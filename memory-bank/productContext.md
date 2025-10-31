# Product Context: Twilio SMS Segment Calculator Web App

## Why This Project Exists

Businesses and developers sending SMS messages through Twilio need an accurate way to estimate costs before sending campaigns. The Twilio billing model is based on message segments, where:

- Standard SMS: 160 characters = 1 segment
- Unicode SMS: 70 characters = 1 segment
- Longer messages are split across multiple segments

Understanding segment counts and associated costs is crucial for budgeting and planning SMS campaigns.

## Problems It Solves

1. **Cost Uncertainty**
   - Users often don't know how many segments their message will consume
   - Difficult to estimate total campaign costs before sending
   - Admin needs a centralized place to configure cost parameters

2. **Manual Calculation Complexity**
   - Manual segment counting is error-prone
   - Different character encodings affect segment counts
   - No easy way to calculate total costs across multiple messages

3. **Configuration Management**
   - Cost parameters change over time
   - Need centralized admin interface to update settings
   - Settings should persist across sessions

## How It Works

### User Flow

1. User enters SMS message text in the interface
2. User enters total number of SMS messages to send
3. System calculates:
   - Total segments per message
   - Total segments for all messages
   - Estimated cost per message
   - Total estimated cost
4. Results are displayed in real-time

### Admin Flow

1. Admin accesses admin panel
2. Admin views current cost configuration:
   - Cost per segment
   - Carrier fees (if applicable)
3. Admin updates settings as needed
4. Settings are saved and used for all future calculations

### Technical Flow

1. Frontend sends message text and quantity to backend API
2. Backend uses Twilio Segment Calculator to determine segments
3. Backend retrieves cost parameters from database/storage
4. Backend calculates total cost
5. Backend returns results to frontend
6. Frontend displays formatted results

## User Experience Goals

### For End Users

- **Simplicity**: Clean, intuitive interface
- **Speed**: Instant calculation results
- **Clarity**: Clear display of segments and costs
- **Accessibility**: Easy to understand cost breakdown

### For Administrators

- **Ease of Configuration**: Simple form to update cost parameters
- **Persistence**: Settings saved automatically
- **Visibility**: Clear display of current configuration
- **Flexibility**: Easy to update as costs change

## Target Users

1. **Marketing Teams**: Planning SMS campaigns and budgets
2. **Developers**: Integrating SMS into applications, need cost estimates
3. **Business Owners**: Understanding SMS costs for their operations
4. **Administrators**: Managing cost parameters for the organization

## Value Proposition

- **Time Savings**: No manual calculation needed
- **Accuracy**: Uses official Twilio Segment Calculator
- **Cost Transparency**: Clear breakdown of estimated costs
- **Configuration Control**: Centralized admin management

## Success Metrics

- Calculation accuracy (should match Twilio's official calculator)
- User adoption and usage frequency
- Admin configuration update frequency
- System responsiveness (calculation speed)

