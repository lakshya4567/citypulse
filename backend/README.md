# CityPulse Backend

FastAPI service for the CityPulse platform.

## Run locally

Create and activate a Python virtual environment, then run:

    pip install -r requirements.txt
    uvicorn app.main:app --reload --port 8000

Copy .env.example to .env before configuring local settings. API docs: http://localhost:8000/docs.

## Current scope

The initial API scaffold includes application configuration, CORS, API versioning and a health endpoint. Report management, authentication, storage, geospatial queries and intelligence services will be implemented as data and provider decisions are finalised. No production database is configured yet.
