# CityPulse Architecture

## Application boundaries

- frontend/ contains the browser application. It communicates with the backend through versioned HTTP APIs.
- backend/ contains API routes, validation schemas, domain models, persistence adapters and application services.
- docs/ contains product and technical documentation.

## Backend domain areas

1. Identity and access — citizen, municipal staff and administrator roles.
2. Reports — report submission, media metadata, location and status history.
3. Geospatial intelligence — map queries, clustering and hotspot detection.
4. Classification — issue category and severity assistance.
5. Duplicates and recurrence — related-report detection and recurring issue analysis.
6. Municipal workflow — verification, department assignment and resolution.
7. Notifications and audit — status updates and traceable actions.

## Data and provider decisions

The initial API scaffold intentionally does not lock the project into a production database, authentication provider, map vendor or AI provider. Those choices should be made against MVP requirements, deployment constraints, privacy and free-tier limits before integration.
