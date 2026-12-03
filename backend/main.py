from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from openai import OpenAI
from pydantic import BaseModel

import fitz
import tempfile
import os

# ==========================================
# ENVIRONMENT VARIABLES
# ==========================================

load_dotenv()

API_KEY = os.getenv("CAIMEX_API_KEY")

# ==========================================
# CAIMEX CLIENT
# ==========================================

client = OpenAI(
    base_url="https://api.caimex.ai/v1",
    api_key=API_KEY
)

# ==========================================
# FASTAPI
# ==========================================

app = FastAPI()

# ==========================================
# MEMORY
# ==========================================

stored_contract = ""

# ==========================================
# CORS
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================================
# HEALTH CHECK
# ==========================================

@app.get("/")
def home():
    return {
        "message": "RightSign AI Backend Running"
    }

# ==========================================
# TEST CAIMEX
# ==========================================

@app.get("/test-caimex")
def test_caimex():

    response = client.chat.completions.create(
        model="caimex/auto",
        messages=[
            {
                "role": "user",
                "content": "Say hello from CAIMEX."
            }
        ]
    )

    return {
        "response": response.choices[0].message.content
    }

# ==========================================
# CONTRACT ANALYSIS
# ==========================================

@app.post("/upload")
async def upload_contract(file: UploadFile = File(...)):

    global stored_contract

    pdf_bytes = await file.read()

    with tempfile.NamedTemporaryFile(delete=False) as temp_file:
        temp_file.write(pdf_bytes)
        pdf_path = temp_file.name

    doc = fitz.open(pdf_path)

    text = ""

    for page in doc:
        text += page.get_text()

    doc.close()

    contract_text = text[:3000]

    stored_contract = contract_text

    prompt = f"""
Return ONLY valid JSON.

Use this exact structure:

{{
    "summary": "short summary",
    "risk_score": "Low/Medium/High",

    "risks": [
        "risk"
    ],

    "rights": [
        "right"
    ],

    "questions": [
        "question"
    ]
}}

Analyse this employment contract.

CONTRACT:

{contract_text}
"""

    response = client.chat.completions.create(
        model="caimex/auto",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return {
        "filename": file.filename,
        "analysis": response.choices[0].message.content,
        "disclaimer":
        "This information is educational and not legal advice."
    }

# ==========================================
# CHAT MODELS
# ==========================================

class ChatRequest(BaseModel):
    question: str

class ClauseRequest(BaseModel):
    clause: str

# ==========================================
# CONTRACT CHATBOT
# ==========================================

@app.post("/chat")
async def chat_about_contract(request: ChatRequest):

    global stored_contract

    if not stored_contract:
        return {
            "answer":
            "Please upload a contract first."
        }

    response = client.chat.completions.create(
        model="caimex/auto",
        messages=[
            {
                "role": "user",
                "content": f"""
You are RightSign AI.

Answer ONLY using the uploaded employment contract.

If the information is not found,
say so.

CONTRACT:

{stored_contract}

QUESTION:

{request.question}
"""
            }
        ]
    )

    return {
        "answer":
        response.choices[0].message.content
    }

# ==========================================
# CLAUSE EXPLAINER
# ==========================================

@app.post("/explain-clause")
async def explain_clause(request: ClauseRequest):

    response = client.chat.completions.create(
        model="caimex/auto",
        messages=[
            {
                "role": "user",
                "content": f"""
You are a legal assistant.

Explain this employment contract clause
in simple English.

Provide:

1. What it means
2. Why it matters
3. Potential risks
4. Questions to ask

CLAUSE:

{request.clause}
"""
            }
        ]
    )

    return {
        "explanation":
        response.choices[0].message.content
    }

# ==========================================
# NEGOTIATION COACH
# ==========================================

@app.post("/negotiation-coach")
async def negotiation_coach():

    global stored_contract

    if not stored_contract:

        return {
            "advice":
            "Please upload a contract first."
        }

    response = client.chat.completions.create(
        model="caimex/auto",
        messages=[
            {
                "role": "user",
                "content": f"""
You are an employment contract negotiation expert.

Review the employment contract.

Identify clauses an employee may wish to negotiate.

For each item provide:

1. Clause

2. Why it may be worth negotiating

3. Suggested question to ask

4. Suggested wording the employee can use

Use simple language.

CONTRACT:

{stored_contract}
"""
            }
        ]
    )

    return {
        "advice":
        response.choices[0].message.content
    }