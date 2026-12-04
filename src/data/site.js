// Everything a page says more than once lives here, so one fact has one wording site-wide.

export const BRAND = 'Bawarchi';

// The main action: the same words in the nav, every hero, the close and the signup form.
export const MAIN_ACTION = 'Sign up your restaurant';
export const SIGNUP_HREF = 'https://partner.mybawarchi.com/signup';

// For restaurants that already have an account: the admin app's login page (the nav's second button).
export const SIGNIN_ACTION = 'Sign in';
export const SIGNIN_HREF = 'https://partner.mybawarchi.com/login';

export const API_URL = import.meta.env.VITE_API_URL || 'https://api.mybawarchi.com/api/v1';

// Shown before the live plan loads (and in the prerendered HTML). Keep it in
// step with the backend's default in subscriptionPlan.model.js.
export const DEFAULT_PLAN = {
  name: 'All-In-One',
  price: 299,
  currency: 'INR',
  billingCycle: 'monthly',
  description: 'For Every Restaurants',
  features: [
    'Guest QR ordering',
    'Digital menu with photos',
    'Order management',
    'Table management',
    'QR codes for every table',
    'Online payments',
  ],
};

// Where restaurants write to us (the form posts here as a mailto).
export const CONTACT_EMAIL = 'mybawarchi@zenvoyager.in';
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;
// MyBawarchi on social media (the footer icons and the schema's sameAs).
export const SOCIALS = [
  { key: 'instagram', label: 'MyBawarchi on Instagram', href: 'https://www.instagram.com/my_bawarchi/' },
  { key: 'youtube', label: 'MyBawarchi videos on YouTube', href: 'https://www.youtube.com/playlist?list=PLRmSgb7_00lY' },
];
export const YOUTUBE_CHANNEL = 'https://www.youtube.com/@ZenVoyager-official';
export const DEMO_VIDEO_URL = 'https://www.youtube.com/watch?v=y3Q02vHyTfc';


export const NAV = [
  { key: 'features', label: 'Features', href: '/features' },
  { key: 'ordering', label: 'Ordering', href: '/how-it-works' },
  { key: 'pricing', label: 'Pricing', href: '/pricing' },
  { key: 'contact', label: 'Contact', href: '/contact' },
];

// The twelve features, grouped the way the Features page shows them. href: the page that tells
// the most about it (a search page from src/data/solutions.js where there is one).
export const FEATURE_GROUPS = [
  {
    id: 'guests',
    label: 'For guests',
    items: [
      { name: 'Guest QR ordering', line: 'Order from the table', href: '/qr-code-menu' },
      { name: 'Parcels and tokens', line: 'Takeaway with a token number', href: '/cafe-software' },
      { name: 'Customer profiles', line: 'Visits and usual orders', href: '/features#guests' },
      { name: 'Coupons and favourites', line: 'Offers guests come back for', href: '/features#guests' },
    ],
  },
  {
    id: 'floor',
    label: 'For the floor',
    items: [
      { name: 'Order management', line: 'Every order, one screen', href: '/features#floor' },
      { name: 'Table management', line: 'Who sits where, who waits', href: '/table-management-software' },
      { name: 'Kitchen display', line: 'Orders on a kitchen TV', href: '/kitchen-display-system' },
      { name: 'QR codes and posters', line: 'A printable code per table', href: '/qr-code-menu' },
    ],
  },
  {
    id: 'office',
    label: 'For the office',
    items: [
      { name: 'Billing with GST', line: 'Cash, UPI, card and receipts', href: '/restaurant-billing-software' },
      { name: 'Menu management', line: 'Prices and dishes in seconds', href: '/features#office' },
      { name: 'Inventory management', line: 'Stock that counts itself', href: '/restaurant-inventory-software' },
      { name: 'Staff roles', line: 'Who can do what, and when', href: '/restaurant-staff-management' },
    ],
  },
];

