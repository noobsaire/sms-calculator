# Technical Context: Twilio SMS Segment Calculator Web App

## Technology Stack

### Backend

- **Runtime**: Node.js (v18+ recommended)
- **Framework**: Express.js
- **Language**: JavaScript (ES6+)
- **Package Manager**: npm

### Frontend

- **HTML5**: Semantic markup
- **CSS3**: Modern styling (optional: CSS framework)
- **JavaScript**: Vanilla ES6+ (no framework initially)
- **Build Tool**: None initially (optional: Vite/Webpack for future)

### Integration

- **Twilio Segment Calculator**: `@twilio/segment-calculator` npm package
- **API Communication**: Fetch API or Axios

### Storage

- **Primary**: JSON file or SQLite (simple, no external dependencies)
- **Future Options**: MongoDB, PostgreSQL

## Development Setup

### Prerequisites

```bash
- Node.js (v18 or higher)
- npm (comes with Node.js)
- Git
- Code editor (VS Code recommended)
```

### Installation Steps

```bash
# Clone repository
git clone <repository-url>
cd sms-calculator

# Install dependencies
npm install

# Start development server
npm run dev
```

### Project Structure

```
sms-calculator/
├── memory-bank/          # Memory Bank documentation
├── backend/              # Backend code
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── controllers/      # Request handlers
│   ├── models/          # Data models
│   ├── utils/           # Utilities
│   ├── storage/         # Data storage
│   └── server.js        # Entry point
├── frontend/            # Frontend code
│   ├── public/         # Static assets
│   ├── css/            # Stylesheets
│   ├── js/             # JavaScript files
│   └── index.html      # Main HTML
├── package.json        # Dependencies and scripts
├── .gitignore         # Git ignore rules
└── README.md          # Project documentation
```

## Dependencies

### Production Dependencies

```json
{
  "express": "^4.18.2",
  "@twilio/segment-calculator": "^1.0.0",
  "body-parser": "^1.20.2",
  "cors": "^2.8.5"
}
```

### Development Dependencies

```json
{
  "nodemon": "^2.0.22"  // Auto-restart on changes
}
```

### Optional Dependencies

```json
{
  "sqlite3": "^5.1.6",           // If using SQLite
  "dotenv": "^16.3.1"            // Environment variables
}
```

## Development Scripts

```json
{
  "start": "node backend/server.js",
  "dev": "nodemon backend/server.js",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

## API Endpoints

### POST /api/calculate
- **Purpose**: Calculate SMS segments and cost
- **Request Body**:
  ```json
  {
    "message": "Your SMS message text",
    "quantity": 100
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "segmentsPerMessage": 2,
      "totalSegments": 200,
      "costPerMessage": 0.0075,
      "totalCost": 0.75
    }
  }
  ```

### GET /api/settings
- **Purpose**: Retrieve current admin settings
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "costPerSegment": 0.0075,
      "carrierFee": 0.001
    }
  }
  ```

### PUT /api/settings
- **Purpose**: Update admin settings
- **Request Body**:
  ```json
  {
    "costPerSegment": 0.0075,
    "carrierFee": 0.001
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Settings updated successfully"
  }
  ```

## Environment Configuration

### Development

- Port: 3000 (default)
- Environment: `development`
- Storage: JSON file in `backend/storage/`

### Production

- Port: Environment variable `PORT`
- Environment: `production`
- Storage: Database or persistent storage

## Technical Constraints

1. **Node.js Version**: Requires Node.js 18+ for modern features
2. **Browser Compatibility**: Modern browsers (Chrome, Firefox, Safari, Edge)
3. **API Rate Limits**: None initially (future: implement if needed)
4. **Storage Limits**: JSON file limited by filesystem (future: migrate to DB)

## Development Tools

- **Editor**: VS Code with extensions:
  - ESLint
  - Prettier
  - Node.js extension
- **Version Control**: Git
- **Testing**: To be added (Jest/Mocha)

## Deployment Considerations

### Platform Options

- **Vercel**: Easy Node.js deployment
- **Render**: Free tier available
- **AWS**: EC2 or Lambda
- **Heroku**: Traditional PaaS

### Environment Variables

```bash
PORT=3000
NODE_ENV=production
STORAGE_PATH=./storage/settings.json
```

## Package Management

- Using npm by default
- `package-lock.json` committed for consistency
- Dependencies kept up-to-date with security patches

## Code Style

- JavaScript ES6+ features
- Async/await for async operations
- Consistent error handling
- Clear variable naming
- Comments for complex logic

