# Daiichi Life Myanmar - Mobile App

React Native mobile application for Daiichi Life Myanmar insurance management.

## Clean Architecture

This app follows clean architecture principles with clear separation of concerns:

### Layers

1. **Presentation Layer** (`src/presentation/`)
   - Screens (Dashboard, Policies, Payments, Profile)
   - UI Components
   - Navigation

2. **Domain Layer** (`src/domain/`)
   - Business Entities (Policy, Claim, Payment, User)
   - Business Logic Interfaces

3. **Data Layer** (`src/data/`)
   - API Client (Axios configuration)
   - Repository Pattern (PolicyRepository, ClaimRepository, PaymentRepository)

## Project Structure

```
mobile/
├── src/
│   ├── presentation/
│   │   └── screens/
│   │       ├── DashboardScreen.tsx
│   │       ├── PoliciesScreen.tsx
│   │       ├── PaymentsScreen.tsx
│   │       └── ProfileScreen.tsx
│   ├── domain/
│   │   └── entities/
│   │       ├── Policy.ts
│   │       ├── Claim.ts
│   │       ├── Payment.ts
│   │       └── User.ts
│   └── data/
│       ├── api/
│       │   └── apiClient.ts
│       └── repositories/
│           ├── PolicyRepository.ts
│           ├── ClaimRepository.ts
│           └── PaymentRepository.ts
├── App.tsx
├── index.js
├── package.json
└── tsconfig.json
```

## Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## API Configuration

Update the API base URL in `src/data/api/apiClient.ts`:

```typescript
const API_BASE_URL = 'http://YOUR_BACKEND_API:5001/api';
```

For local development with Expo:
- Android Emulator: `http://10.0.2.2:5001/api`
- iOS Simulator: `http://localhost:5001/api`
- Physical Device: `http://YOUR_COMPUTER_IP:5001/api`

## Features

- Dashboard with policy overview and quick actions
- Policy management and details
- Payment history and new payment creation
- Claim submission and tracking
- User profile management
- Offline support with AsyncStorage
- JWT authentication

## Dependencies

- React Native 0.74.5
- Expo ~51.0.0
- React Navigation 6.x
- Axios for API calls
- AsyncStorage for local storage
- TypeScript for type safety

## Development

The app uses TypeScript for type safety. All API responses are properly typed using interfaces from the domain layer.

### Adding New Features

1. Define entity in `src/domain/entities/`
2. Create repository in `src/data/repositories/`
3. Build UI in `src/presentation/screens/`
4. Add navigation route in `App.tsx`

## Testing

The app includes sample API calls that connect to the backend. Ensure the backend API is running before testing.
