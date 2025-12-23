# Audible E2E Test Framework - Regression Suite

## Overview
Complete end-to-end test framework for Audible with 24 steps covering the full user journey from subscription to cancellation, including screenshots and PDF generation.

## Features
- 24 comprehensive test steps
- Step-by-step execution with detailed logging
- Saved authentication (login once, reuse everywhere)
- Configurable step range (run specific steps)
- Smart waits and auto-retry logic
- Screenshot capture at each step
- PDF report generation
- Backend integration (Python script execution)

## Structure
```
audible-regression/
├── audible/
│   ├── tests/
│   │   ├── e2e-21-optimized.spec.ts  # Main E2E test with 24 steps
│   │   ├── step-runner.spec.ts       # Basic step runner (19 steps)
│   │   └── auth.setup.ts             # Authentication setup
│   └── pages/
│       └── config/
│           └── testConfig.ts       # Test configuration
├── playwright.config.ts            # Playwright configuration
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript configuration
├── omega_cancel.py                 # Backend cancellation script
└── README.md                       # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

3. Create `.env` file with credentials:
```
TEST_EMAIL=your-email@example.com
TEST_PASSWORD=your-password
```

## Usage

### Run Full Flow (All 24 Steps) - Optimized Version
```bash
npx playwright test e2e-21-optimized --project=chromium --headed
```

### Run Basic Flow (19 Steps)
```bash
npx playwright test step-runner --project=chromium --headed
```

### Run Specific Steps
Edit the test file:
```typescript
const START_FROM_STEP = 1;   // Change to start from specific step
const END_AT_STEP = 24;      // Change to end at specific step
```

### First Time Setup (Create Auth File)
```bash
npx playwright test --project=setup
```

## Test Steps

1. Navigate to Audible (using saved auth)
2. Search for book
3. Select book
4. Click Try for Free
5. Confirm subscription
6. Verify subscription success
7. Navigate to Library
8. Search for book to purchase
9. Select book to purchase
10. Click Buy Now
11. Confirm purchase
12. Verify purchase success
13. Verify book in library (with auto-refresh)
14. Navigate to Account
15. Start cancellation
16. Continue cancellation
17. Submit cancellation reason
18. Keep membership
19. Backend Omega Cancel (Python script)

## Configuration

### Test Timeout
Default: 5 minutes (300 seconds)
Edit in `playwright.config.ts`:
```typescript
timeout: 300000
```

### Test Data
Edit in `audible/pages/config/testConfig.ts`:
```typescript
testData: {
    searchQuery: 'audiobook',
    bookTitle: 'Your Book Title',
    ayclBundleAsin: 'B0B94KLLJJ'
}
```

## Notes

- Saved authentication persists in `playwright/.auth/user.json`
- Python script requires Python 3.x installed
- Tests run in headed mode by default for visibility
- Auto-refresh logic in Step 13 waits for book to appear in library

## Troubleshooting

**Auth file missing:**
```bash
npx playwright test --project=setup
```

**Network timeout:**
Increase timeout in `playwright.config.ts`

**Python script fails:**
Ensure Python is installed and `omega_cancel.py` is in the root directory

## License
Internal use only
