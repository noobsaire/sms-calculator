# System Patterns: Twilio SMS Segment Calculator Web App

## System Architecture

### High-Level Architecture

```
┌─────────────────┐
│   Frontend UI   │  (User Interface + Admin Panel)
└────────┬────────┘
         │
         │ HTTP/REST
         │
┌────────▼────────┐
│  Node.js/Express │  (Backend API)
│     Server       │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐  ┌─▼────┐
│ Twilio│  │Database│
│Segment│  │/Storage│
│ Calc  │  │  (JSON │
│       │  │ /SQLite)│
└───────┘  └────────┘
```

### Component Architecture

1. **Frontend Layer**
   - User Interface (HTML/CSS/JavaScript)
   - Admin Panel (HTML/CSS/JavaScript)
   - API Client (fetch/axios)

2. **Backend Layer**
   - Express.js Server
   - API Routes (/api/calculate, /api/settings)
   - Business Logic (calculation, validation)
   - Data Access Layer (database/storage)

3. **Integration Layer**
   - Twilio Segment Calculator wrapper
   - Configuration management

4. **Storage Layer**
   - Admin settings persistence
   - Optional: Calculation history

## Key Technical Decisions

### Backend Framework
- **Choice**: Express.js
- **Reason**: Lightweight, flexible, widely adopted
- **Alternative Considered**: Fastify (more performant but less ecosystem)

### Frontend Approach
- **Choice**: Vanilla HTML/CSS/JavaScript initially
- **Reason**: Simple, no build step, fast iteration
- **Future Option**: React for scalability if needed

### Storage Solution
- **Choice**: Start with JSON file or SQLite
- **Reason**: Simple, no external dependencies
- **Future Option**: MongoDB/PostgreSQL for production scale

### API Design
- **Style**: RESTful
- **Format**: JSON request/response
- **Error Handling**: Consistent error response format

## Design Patterns

### 1. API Route Pattern

```javascript
// Route handler structure
app.post('/api/calculate', async (req, res) => {
  try {
    // Validate input
    // Business logic
    // Return response
  } catch (error) {
    // Error handling
  }
});
```

### 2. Calculation Service Pattern

```javascript
// Separation of concerns
class SMSCalculatorService {
  calculateSegments(message) { }
  calculateCost(segments, settings) { }
  getTotalCost(message, quantity, settings) { }
}
```

### 3. Configuration Management Pattern

```javascript
// Centralized settings
class SettingsManager {
  getSettings() { }
  updateSettings(newSettings) { }
  validateSettings(settings) { }
}
```

### 4. Error Handling Pattern

```javascript
// Consistent error responses
{
  success: false,
  error: {
    code: "VALIDATION_ERROR",
    message: "Invalid input"
  }
}
```

## Component Relationships

### Frontend Components

- **Calculator Form**: User input fields
- **Results Display**: Shows calculation results
- **Admin Form**: Settings configuration
- **API Client**: Handles all backend communication

### Backend Components

- **Router**: Express route definitions
- **Controllers**: Request handling logic
- **Services**: Business logic (calculation, settings)
- **Storage**: Data persistence layer
- **Validators**: Input validation utilities

## Critical Implementation Paths

### Calculation Flow

1. Client sends POST to `/api/calculate`
2. Server validates input (message text, quantity)
3. Server calls Twilio Segment Calculator
4. Server retrieves cost settings from storage
5. Server calculates total cost
6. Server returns JSON response
7. Client displays results

### Settings Update Flow

1. Admin sends PUT to `/api/settings`
2. Server validates new settings
3. Server updates storage
4. Server returns confirmation
5. Client updates display

### Error Handling Flow

1. Try-catch blocks at route level
2. Validation errors return 400
3. Server errors return 500
4. Consistent error format for all responses

## Data Flow Patterns

### Request Flow
```
Client → Express Router → Controller → Service → Storage/Calculator → Response
```

### Configuration Flow
```
Admin → PUT /api/settings → SettingsService → Storage → Confirmation
```

### Calculation Flow
```
User → POST /api/calculate → CalculatorService → TwilioCalc + Settings → Result
```

## Security Considerations

- Input validation on all endpoints
- No sensitive data exposure
- CORS configuration for frontend
- Sanitize user inputs

## Scalability Considerations

- Stateless API design
- Future: Add caching layer
- Future: Rate limiting
- Future: Database migration path ready

