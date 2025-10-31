# Twilio SMS Segment Calculator Web App

A Node.js web application that integrates with the Twilio Segment Calculator to estimate SMS costs. This project includes a user interface for calculating SMS segment counts and total estimated costs, as well as a protected admin panel for managing cost parameters.

## Features

- **SMS Segment Calculation**: Calculate total segments for SMS messages using Twilio's segment calculator
- **Smart Encoding**: Automatically optimizes messages to use GSM-7 encoding when possible
- **Cost Estimation**: Estimate total costs based on configurable cost per segment and carrier fees
- **User Interface**: Simple, intuitive interface for calculating SMS costs
- **Protected Admin Panel**: Secure admin panel with username/password authentication
- **Memory Bank Integration**: Comprehensive documentation system for project context

## Project Structure

```
sms-calculator/
├── memory-bank/          # Memory Bank documentation
│   ├── projectbrief.md
│   ├── productContext.md
│   ├── systemPatterns.md
│   ├── techContext.md
│   ├── activeContext.md
│   ├── progress.md
│   └── project_plan.md
├── backend/              # Backend code
│   ├── routes/          # API routes
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── middleware/      # Authentication middleware
│   ├── models/          # Data models
│   ├── utils/           # Utilities
│   ├── storage/         # Data storage
│   └── server.js        # Entry point
├── frontend/            # Frontend code
│   ├── public/         # Static assets
│   ├── css/            # Stylesheets
│   ├── js/             # JavaScript files
│   ├── index.html      # Calculator page
│   ├── login.html      # Admin login page
│   └── admin.html      # Admin settings page
├── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start
```

## Default Admin Credentials

**Username**: `admin`  
**Password**: `admin123`

**⚠️ IMPORTANT**: Change these credentials in production by setting environment variables:
- `ADMIN_USERNAME` - Admin username
- `ADMIN_PASSWORD` - Admin password
- `JWT_SECRET` - JWT secret key for token signing

## Database

The application uses **SQLite** (`better-sqlite3`) to store:
- **Admin credentials** (hashed passwords using bcrypt)
- **Admin settings** (cost per segment, carrier fees)

Database file: `backend/storage/database.db`

**Note for Vercel**: SQLite files are ephemeral in serverless functions. For production, consider using Vercel Postgres or an external database service.

## API Endpoints

### Public Endpoints

**POST /api/calculate**
Calculate SMS segments and cost.

Request Body:
```json
{
  "message": "Your SMS message text",
  "quantity": 100
}
```

Response:
```json
{
  "success": true,
  "data": {
    "segmentsPerMessage": 2,
    "totalSegments": 200,
    "costPerMessage": 0.0075,
    "totalCost": 0.75,
    "encoding": "GSM-7"
  }
}
```

**POST /api/auth/login**
Admin login (returns JWT token).

Request Body:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

### Protected Endpoints (Require Authentication)

**GET /api/settings**
Retrieve current admin settings (requires Bearer token).

**PUT /api/settings**
Update admin settings (requires Bearer token).

## Environment Variables

For production, set these environment variables:

```bash
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_secure_password
JWT_SECRET=your_jwt_secret_key
PORT=3000
```

## Security Features

- JWT-based authentication for admin access
- Protected API endpoints with middleware
- Secure password storage (change default credentials)
- Session-based token management
- Automatic redirect to login for unauthorized access

## Project Status

**Phase**: Complete - Application fully functional

- ✅ Phase 1: Setup and Initialization
- ✅ Phase 2: Backend Development
- ✅ Phase 3: Frontend Development
- ✅ Authentication and Security

See `memory-bank/progress.md` for detailed progress tracking.

## License

ISC
