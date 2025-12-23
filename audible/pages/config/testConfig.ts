import dotenv from 'dotenv';

dotenv.config();
console.log('Environment variables loaded:', !!process.env.TEST_EMAIL);

export const testConfig = {
    credentials: {
        email: process.env.TEST_EMAIL || '',
        password: process.env.TEST_PASSWORD || ''
    },
    urls: {
        baseUrl: 'https://example.audible.com/',
        accountUrl: 'https://example.audible.com/account/overview',
        pauseSuccessUrl: 'https://example.audible.com/account/overview?PAUSE_SUCCESS=true&PAUSE_TIME=1762687650685',
        resumeSuccessUrl: 'https://example.audible.com/account/overview?RESUME_SUCCESS=true&RESUME_TIME=1762687675019',
        thankYouPagePattern: '/typ'
    },
    books: {
        searchQuery: 'audiobook',
        trialBook: {
            title: 'Stranger in the Woods',
            searchTerm: 'audiobook'
        },
        purchaseBook: {
            title: 'The Let Them Theory',
            libraryTitle: 'The Let Them Theory: A Life-',
            searchTerm: 'audiobook'
        },
        previewBook: {
            title: 'Onyx Storm',
            searchTerm: 'Onyx Storm',
            sampleButton: 'Play Sample for Onyx Storm'
        },
        cartBook: {
            title: 'Gene Keys',
            searchTerm: 'Gene Keys'
        }
    },
    ui: {
        searchBox: 'Search for an audiobook,',
        messages: {
            successHeading: 'Thanks, you\'re all set.',
            welcomeTrialHeading: 'Welcome to your 30-day trial',
            welcomePremiumHeading: 'Welcome to Premium Plus'
        },
        buttons: {
            submitSearch: 'Submit Search',
            tryForFree: 'Try for $',
            buyNow: 'Buy Now for $',
            confirmPurchase: 'Confirm purchase',
            keepMembership: 'Keep my membership',
            startMembership: 'Start membership',
            cancelMembership: 'Cancel membership',
            continueCancelling: 'No thanks, continue cancelling',
            finishCancelling: 'Finish Cancelling',
            submit: 'Submit',
            pauseMembership: 'Pause membership',
            pauseFor90Days: 'Pause for 90 days',
            resumeMembership: 'Resume membership',
            yes: 'Yes',
            moreOptions: 'More options',
            addToCart: 'Add to Cart',
            goToCheckout: 'Go to checkout',
            confirmOrder: 'Confirm order',
            preview: 'Preview'
        },
        links: {
            library: 'Library',
            viewMembershipDetails: 'View membership details',
            inCart: 'In Cart'
        },
        subscriptionButtons: ['Start Now', 'Start now', 'Continue', 'Activate', 'Confirm', 'Start Membership'],
        confirmationButtons: ['Start now', 'Start Now', 'Continue', 'Confirm'],
        cancellationReason: 'I couldn\'t find audiobooks I liked in the French-language catalogue',
        discountConfirmationTexts: [
            'A 3-month discount has been',
            '3-month discount',
            'discount has been applied',
            'discount has been',
            'You will receive'
        ],
        switchPlanSelectors: [
            'span.bc-text.bc-pub-block:has-text("Switch plan")',
            'adbl-legacy-style-scope:has-text("Switch plan Switch and get a") button',
            '[class*="bc-text"][class*="bc-pub-block"]:has-text("Switch plan")',
            'button:has-text("Switch plan")',
            'span:has-text("Switch plan")',
            '[class*="legacy"]:has-text("Switch plan") button',
            '*:has-text("Switch plan Switch and get a") button'
        ]
    },
    settings: {
        testTimeout: 900000, // 15 minutes
        viewport: { width: 1920, height: 1080 },
        stepRange: {
            start: 1,
            end: 24
        },
        timeouts: {
            short: 2000,
            medium: 3000,
            long: 5000,
            sample: 7000,
            popup: 10000,
            navigation: 60000,
            webPlayer: 15000
        },
        retryAttempts: {
            default: 3,
            switchPlan: 5,
            libraryRefresh: 10,
            resumeButton: 15
        }
    },
    testData: {
        searchQuery: 'audiobook',
        bookTitle: 'Undeniably Enemies',
        audiobookName: 'Undeniably Enemies Audiobook',
        ayclBundleAsin: 'B0B94KLLJJ',
        ayclBundleTitle: 'Your Book Title Here'
    }
};
