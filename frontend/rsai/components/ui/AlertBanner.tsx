interface AlertBannerProps {
  variant?: "error" | "warning" | "info";
  message: string;
  className?: string;
}

const VARIANT_STYLES: Record<NonNullable<AlertBannerProps["variant"]>, string> = {
  error: "bg-red-50 border-red-200 text-red-800",
  warning: "bg-gold-soft border-gold/40 text-navy",
  info: "bg-teal-soft border-teal/30 text-navy",
};

export function AlertBanner({
  variant = "error",
  message,
  className = "",
}: AlertBannerProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`border rounded-lg px-4 py-3 text-sm ${VARIANT_STYLES[variant]} ${className}`.trim()}
    >
      {message}
    </div>
  );
}
