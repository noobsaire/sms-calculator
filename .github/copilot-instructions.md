# Copilot Instructions for SMS Calculator Project

## Overview

This project is a Node.js web application that integrates with the Twilio Segment Calculator to estimate SMS costs. It includes a user-friendly interface for calculating SMS segment counts and costs, as well as an admin panel for managing cost parameters.

## Architecture

### Backend

- **Entry Point**: `backend/server.js`
- **Components**:
  - **Routes**: Defined in `backend/routes/api.js`.
  - **Controllers**: Handle request logic (e.g., `authController.js`, `calculateController.js`).
  - **Services**: Encapsulate business logic (e.g., `SMSCalculatorService.js`).
  - **Middleware**: Authentication logic in `backend/middleware/auth.js`.
  - **Storage**: JSON-based storage in `backend/storage/settings.json`.

### Frontend

- **HTML Pages**:
  - `frontend/index.html`: Main calculator interface.
  - `frontend/login.html`: Admin login page.
  - `frontend/admin.html`: Admin settings page.
- **Assets**:
  - CSS: `frontend/css/style.css`
  - JavaScript: `frontend/js/`

### Integration

- **Twilio Segment Calculator**: Utilizes the `@twilio/segment-calculator` npm package.
- **API Communication**: Fetch API for frontend-backend communication.

## Developer Workflows

### Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd sms-calculator
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   node backend/server.js
   ```

### Testing

- Use the `test-api.ps1` script to test API endpoints.
- Ensure Node.js (v18+) is installed for compatibility.

### Deployment

- Deployment instructions are in `DEPLOYMENT.md` and `VERCEL_DEPLOYMENT.md`.
- Configuration for Vercel is in `vercel.json`.

## Project-Specific Conventions

- **Controllers**: Each controller should handle a specific feature (e.g., authentication, calculation).
- **Services**: Encapsulate reusable business logic.
- **Storage**: Use `settings.json` for configuration; future options include MongoDB or PostgreSQL.
- **Frontend**: Keep JavaScript modular (e.g., separate files for admin, calculator, login).

## Key Files and Directories

- `backend/server.js`: Application entry point.
- `backend/routes/api.js`: Defines API endpoints.
- `backend/controllers/`: Request handlers.
- `frontend/`: Static assets and HTML pages.
- `memory-bank/`: Documentation and context files.

## Notes for AI Agents

- Follow the modular structure for adding new features.
- Use existing patterns in `controllers/` and `services/` for backend logic.
- Ensure compatibility with Twilio's segment calculator when modifying SMS-related logic.
- Update `memory-bank/activeContext.md` with significant changes to maintain project context.
