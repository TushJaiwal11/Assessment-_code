# CX Full Stack Assessment

Git repository: https://github.com/TushJaiwal11/Assessment-_code.git

## Tech Stack

Backend: Spring Boot 3.2, Spring Security, JWT, Spring Data JPA, PostgreSQL, Lombok

Frontend: React, Vite, TanStack Router, TanStack Form, Zustand, Axios

## Features

- JWT authentication with access and refresh tokens
- Access token refresh from Axios interceptor
- HTTP-only token cookies plus Authorization header support
- Multi-stage application form with 5 independent save endpoints
- Multipart form-data support for all stages
- Resume form progress with persisted form state
- File upload support for resume, ID proof, and additional documents
- Paginated form listing with status filtering and sorting

## Setup Instructions

### Prerequisites

- Java 17 or later
- Maven 3.8 or later
- Node.js 18 or later
- PostgreSQL running locally

### Backend

1. Create a PostgreSQL database named `cx`.
2. Update database credentials in `backend/src/main/resources/application.yaml` if needed.
3. Start the backend:

```bash
cd backend
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Environment Configuration

Backend configuration is in `backend/src/main/resources/application.yaml`.

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/cx
    username: postgres
    password: Tushar@123

jwt:
  secret: cx-super-secret-key-for-jwt-must-be-very-long-at-least-256-bits-long-string
  access-token-expiration: 900000
  refresh-token-expiration: 604800000

file:
  upload-dir: ./uploads

cors:
  allowed-origins:
    - http://localhost:3000
    - http://localhost:5173
```

Notes:

- `access-token-expiration` is 15 minutes.
- `refresh-token-expiration` is 7 days.
- Uploaded files are stored in `./uploads`.
- Frontend API base URL is configured in `frontend/src/api/client.js`.

## API Documentation

Base URL: `http://localhost:8080/api`

### Response Format

```json
{
  "success": true,
  "message": "Stage 1 saved",
  "data": {}
}
```

### Auth APIs

| Method | Endpoint | Body | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | `{ "username": "test", "email": "test@example.com", "password": "password123" }` | Register user |
| POST | `/auth/login` | `{ "username": "test", "password": "password123" }` | Login user |
| POST | `/auth/refresh` | `{ "refreshToken": "token" }` | Refresh access token |
| POST | `/auth/logout` | None | Logout current user |
| GET | `/auth/me` | None | Get authenticated user |

### Form APIs

All form endpoints require authentication.

| Method | Endpoint | Content Type | Fields |
| --- | --- | --- | --- |
| POST | `/forms/stage1` | `multipart/form-data` | `firstName`, `lastName`, `email`, `phone`, `dateOfBirth`, optional `formId` |
| POST | `/forms/stage2` | `multipart/form-data` | `formId`, `addressLine1`, optional `addressLine2`, `city`, `state`, `pinCode`, `country` |
| POST | `/forms/stage3` | `multipart/form-data` | `formId`, `jobTitle`, `company`, `experience`, `skills`, optional `linkedinUrl` |
| POST | `/forms/stage4` | `multipart/form-data` | `formId`, optional `resume`, optional `idProof`, optional `additionalDocs` |
| POST | `/forms/stage5` | `multipart/form-data` | `formId`, `termsAccepted`, optional `additionalNotes` |
| GET | `/forms` | Query params | `page`, `size`, `status`, `sortBy`, `sortDir` |
| GET | `/forms/{formId}` | None | Fetch one form |

### Example Stage 1 Request

```bash
curl -X POST http://localhost:8080/api/forms/stage1 \
  -H "Authorization: Bearer <access-token>" \
  -F "firstName=Tushar" \
  -F "lastName=Jaiwal" \
  -F "email=tushar@example.com" \
  -F "phone=+91721969844" \
  -F "dateOfBirth=2000-11-11"
```

### Example Form List Request

```bash
curl "http://localhost:8080/api/forms?page=0&size=10&sortBy=createdAt&sortDir=desc&status=IN_PROGRESS" \
  -H "Authorization: Bearer <access-token>"
```

## Project Structure

```text
project/
  backend/
    src/main/java/com/cx/
      config/
      controller/
      dto/
      entity/
      repository/
      security/
      service/
      util/
    src/main/resources/application.yaml
    pom.xml
  frontend/
    src/
      api/
      components/
      pages/
      routes/
      store/
      utils/
    package.json
```

## Submission

Submit this GitHub repository link:

```text
https://github.com/TushJaiwal11/Assessment-_code.git
```
