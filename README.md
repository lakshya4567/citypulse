# CityPulse

**Don't just report city problems. Understand them, connect them, prioritise them and help get them solved.**

CityPulse is a civic infrastructure monitoring and problem-analysis platform. It connects citizen observations, geographic patterns, civic intelligence and municipal workflows to help cities identify, understand, prioritise and resolve infrastructure problems.

## Repository structure

    citypulse/
    ├── frontend/   # Vite + React + TypeScript application
    ├── backend/    # FastAPI application and API services
    └── docs/       # Product and technical documentation

## Platform capabilities

- Citizen reports with descriptions, photos and geographic locations.
- Interactive city map with issue categories, filters and hotspots.
- Intelligence services for classification, duplicate detection, recurrence analysis and prioritisation.
- Municipal workflows for verification, assignment and resolution tracking.
- Citizen-facing status updates and city-wide insights.

## Local development

Frontend: enter frontend/, run npm install, then npm run dev.

Backend: enter backend/, create a Python virtual environment, run pip install -r requirements.txt, then uvicorn app.main:app --reload --port 8000.

The backend API documentation is available at http://localhost:8000/docs while the server is running.

## Development status

The repository has separate frontend and backend applications. The backend currently provides its initial FastAPI foundation and health endpoint; database integration, authentication, reports, maps, uploads, authority workflows and intelligence features will be built as incremental full-stack milestones.
