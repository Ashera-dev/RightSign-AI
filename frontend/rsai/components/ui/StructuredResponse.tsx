import { Fragment, type ReactNode } from "react";

interface StructuredSection {
  number?: string;
  title?: string;
  blocks: ContentBlock[];
}

type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] };

function stripSurroundingBold(text: string): string {
  return text.replace(/^\*\*(.+)\*\*$/, "$1").trim();
}

function renderInlineFormatting(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-navy">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function parseLinesToBlocks(lines: string[]): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  let paragraphBuffer: string[] = [];
  let listBuffer: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      blocks.push({
        type: "paragraph",
        text: paragraphBuffer.join(" ").trim(),
      });
      paragraphBuffer = [];
    }
  };

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({
        type: "list",
        items: [...listBuffer],
      });
      listBuffer = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      flushList();
      blocks.push({
        type: "subheading",
        text: stripSurroundingBold(headingMatch[1]),
      });
      continue;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      listBuffer.push(bulletMatch[1].trim());
      continue;
    }

    flushList();
    paragraphBuffer.push(line);
  }

  flushParagraph();
  flushList();

  return blocks;
}

function parseStructuredSections(content: string): StructuredSection[] {
  const normalized = content.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const lines = normalized.split("\n");
  const sections: StructuredSection[] = [];
  let currentNumber: string | undefined;
  let currentTitle: string | undefined;
  let currentLines: string[] = [];

  const pushCurrentSection = () => {
    const blocks = parseLinesToBlocks(currentLines);
    if (currentTitle || blocks.length > 0) {
      sections.push({
        number: currentNumber,
        title: currentTitle,
        blocks,
      });
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const numberedMatch = trimmed.match(
      /^(?:#{1,4}\s*)?(?:\*\*)?(\d{1,2})[.)]\s+(.+?)(?:\*\*)?$/
    );

    if (numberedMatch) {
      const candidateTitle = stripSurroundingBold(numberedMatch[2]);
      // Treat short/heading-like numbered lines or explicit "Title: body" lines cleanly
      const colonSplit = candidateTitle.match(
        /^(\*\*[^*]{2,60}:\*\*|[^:]{2,60}:)\s+(.+)$/
      );

      pushCurrentSection();
      currentNumber = numberedMatch[1];

      if (colonSplit) {
        currentTitle = stripSurroundingBold(colonSplit[1]).replace(/:$/, "").trim();
        currentLines = [colonSplit[2]];
      } else {
        currentTitle = candidateTitle.replace(/:$/, "").trim();
        currentLines = [];
      }
      continue;
    }

    currentLines.push(rawLine);
  }

  pushCurrentSection();

  return sections;
}

interface StructuredResponseProps {
  content: string;
  variant?: "cards" | "prose";
}

export function StructuredResponse({
  content,
  variant = "cards",
}: StructuredResponseProps) {
  const sections = parseStructuredSections(content);
  const hasNumberedSections = sections.some((section) => Boolean(section.number));

  if (sections.length === 0) {
    return null;
  }

  if (!hasNumberedSections || variant === "prose") {
    const allBlocks = sections.flatMap((section) => {
      const prefix: ContentBlock[] = section.title
        ? [
            {
              type: "subheading",
              text: section.number
                ? `${section.number}. ${section.title}`
                : section.title,
            },
          ]
        : [];
      return [...prefix, ...section.blocks];
    });

    return (
      <div className="space-y-3 text-[15px] text-navy/90 leading-[1.7] max-w-[70ch]">
        {allBlocks.map((block, index) => {
          if (block.type === "subheading") {
            return (
              <h4
                key={index}
                className="text-sm font-semibold text-navy pt-1 first:pt-0"
              >
                {renderInlineFormatting(block.text)}
              </h4>
            );
          }

          if (block.type === "list") {
            return (
              <ul key={index} className="list-disc pl-5 space-y-1.5">
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx}>{renderInlineFormatting(item)}</li>
                ))}
              </ul>
            );
          }

          return <p key={index}>{renderInlineFormatting(block.text)}</p>;
        })}
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      {sections.map((section, index) => (
        <div
          key={index}
          className="rounded-xl border border-border-subtle bg-background/70 p-4 sm:p-5"
        >
          {section.title && (
            <div className="flex items-start gap-3">
              {section.number && (
                <span className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md bg-navy text-white text-[11px] font-bold px-1.5 tabular-nums mt-0.5">
                  {section.number.padStart(2, "0")}
                </span>
              )}
              <h4 className="text-[15px] sm:text-base font-semibold text-navy leading-snug">
                {renderInlineFormatting(section.title)}
              </h4>
            </div>
          )}

          {section.blocks.length > 0 && (
            <div
              className={`space-y-2.5 text-sm sm:text-[15px] text-navy/90 leading-[1.7] max-w-[70ch] ${
                section.title ? (section.number ? "mt-2.5 sm:pl-9" : "mt-2.5") : ""
              }`}
            >
              {section.blocks.map((block, blockIdx) => {
                if (block.type === "subheading") {
                  return (
                    <h5
                      key={blockIdx}
                      className="text-sm font-semibold text-navy pt-1"
                    >
                      {renderInlineFormatting(block.text)}
                    </h5>
                  );
                }

                if (block.type === "list") {
                  return (
                    <ul key={blockIdx} className="list-disc pl-5 space-y-1.5">
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx}>{renderInlineFormatting(item)}</li>
                      ))}
                    </ul>
                  );
                }

                return <p key={blockIdx}>{renderInlineFormatting(block.text)}</p>;
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
