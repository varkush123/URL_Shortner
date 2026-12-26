
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from pydantic import BaseModel, HttpUrl
import secrets
import string


# Create FastAPI application
app = FastAPI(title="LinkForge API")


# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# Temporary storage for URLs
url_database = {}


# Define the URL request format
class URLRequest(BaseModel):
    original_url: HttpUrl


# Generate a random 8-character code
def generate_short_code():

    characters = string.ascii_letters + string.digits

    short_code = ''.join(
        secrets.choice(characters) for _ in range(8)
    )

    return short_code


# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to LinkForge API!"
    }


# Create a short URL
@app.post("/api/shorten")
def shorten_url(data: URLRequest):

    original_url = str(data.original_url)

    short_code = generate_short_code()

    # Check if code already exists
    while short_code in url_database:
        short_code = generate_short_code()

    # Save URL mapping
    url_database[short_code] = original_url

    return {
        "original_url": original_url,
        "short_url": f"http://127.0.0.1:8000/{short_code}",
        "short_code": short_code
    }


# Redirect to original URL
@app.get("/{short_code}")
def redirect_url(short_code: str):

    if short_code not in url_database:
        raise HTTPException(
            status_code=404,
            detail="Short URL not found"
        )

    original_url = url_database[short_code]

    return RedirectResponse(url=original_url)
