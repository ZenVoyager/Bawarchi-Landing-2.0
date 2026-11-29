// The legal pages: Terms, Privacy and Refunds. One source for mybawarchi.com;
// the partner and guest apps link (and redirect) here.
import { CONTACT_EMAIL } from './site.js';

export const COMPANY = 'ZenVoyager Pvt. Ltd.';
export const UPDATED = '29 November 2026';

// A paragraph is a string; a list is { list: [...] }.
export const LEGAL = {
  terms: {
    slug: 'terms',
    title: 'Terms and Conditions',
    lead: `These terms are the agreement between you and ${COMPANY} for using MyBawarchi. Please read them before you sign up or order.`,
    sections: [
      {
        id: 'about',
        title: 'Who we are',
        body: [
          `MyBawarchi ("MyBawarchi", "we", "us") is restaurant software made and run by ${COMPANY}, a company registered in India. It is offered at mybawarchi.com, partner.mybawarchi.com (for restaurants) and app.mybawarchi.com (for guests).`,
          'By creating an account, paying for a plan or placing an order through MyBawarchi, you agree to these terms. If you do not agree, please do not use the service.',
        ],
      },
      {
        id: 'service',
        title: 'What MyBawarchi does',
        body: [
          'MyBawarchi lets a restaurant put its menu on a QR code at each table, take orders from guests, send them to the kitchen, and manage tables, menu, stock, coupons and sales reports from one dashboard.',
          'We provide the software only. We do not cook, sell or deliver food. Each order a guest places is between the guest and that restaurant.',
        ],
      },
      {
        id: 'restaurants',
        title: 'For restaurants',
        body: [
          'To use the partner dashboard you must create an account with true and complete details, and you must be allowed to act for the restaurant you register.',
          {
            list: [
              'You are responsible for everything done through your account and for keeping your password safe. Tell us at once if you think someone else has used it.',
              'You are responsible for your menu, prices, taxes, photos, offers and food: they must be accurate and lawful, and you must hold the licences your business needs, such as FSSAI registration and GST where it applies.',
              'You must deliver the orders you accept, handle guest complaints and refunds for food and bills yourself, and follow consumer protection and food safety law.',
              'You keep ownership of your content. You give us permission to store and show it so the service works, for example showing your menu to guests.',
            ],
          },
        ],
      },
      {
        id: 'plan',
        title: 'Plans and payment',
        body: [
          'Restaurants pay for a MyBawarchi plan. The price, billing period and what is included are shown on the pricing page and before you pay. Prices are in Indian rupees, and GST is added where it applies.',
          {
            list: [
              'New restaurants pay for the first plan period before the dashboard opens. Each payment covers one period (for example one month) from the day you pay, or from the end of your current period if you renew early.',
              'Payments are made online through PhonePe. We do not see or store your card, UPI or bank login details.',
              'Plans do not renew automatically. Before a plan ends we show a reminder in the dashboard, and you renew by paying again.',
              'We may change the plan price for future periods. A change never affects a period you have already paid for, and we will show the new price before you pay.',
            ],
          },
          'Refunds for plan payments are covered by our Refund and Cancellation Policy.',
        ],
      },
      {
        id: 'guests',
        title: 'For guests',
        body: [
          'Guests can browse a menu, sign in with a mobile number or Google account, and place orders at a restaurant that uses MyBawarchi.',
          'The restaurant sets the menu, prices and taxes, prepares the food and settles the bill. Questions or complaints about food, service, the bill or a refund should go to the restaurant first. We will help where the problem is with the app itself.',
        ],
      },
      {
        id: 'use',
        title: 'Using the service fairly',
        body: [
          'You agree not to:',
          {
            list: [
              'break any law, or use MyBawarchi to sell anything illegal;',
              'place fake orders, or misuse coupons or another person’s account;',
              'upload content that is false, offensive, or that you do not have the right to use;',
              'try to break into, overload, copy or reverse engineer the service, or reach data that is not yours.',
            ],
          },
          'We may suspend or close an account that breaks these terms, and we will tell you why where the law allows.',
        ],
      },
      {
        id: 'ip',
        title: 'Our software and brand',
        body: [
          `The MyBawarchi software, design, name and logo belong to ${COMPANY}. Your plan lets you use the service; it does not give you ownership of it or the right to resell it.`,
        ],
      },
      {
        id: 'availability',
        title: 'Availability and changes',
        body: [
          'We work to keep MyBawarchi running at all times, but it may sometimes be unavailable because of maintenance, internet or hosting problems, or events outside our control. We may add, change or remove features over time.',
        ],
      },
      {
        id: 'liability',
        title: 'Limits of our liability',
        body: [
          'MyBawarchi is provided "as is". To the extent the law allows, we are not liable for indirect losses such as lost profit, lost sales or lost data, or for the food, service or conduct of any restaurant or guest.',
          'Where we are liable, our total liability to a restaurant is limited to the amount it paid us for the plan in the three months before the claim.',
        ],
      },
      {
        id: 'ending',
        title: 'Closing your account',
        body: [
          `You can stop using MyBawarchi at any time, and ask us to close your account by writing to ${CONTACT_EMAIL}. We may close an account that breaks these terms or stays unpaid. After an account closes we keep or delete data as our Privacy Policy describes.`,
        ],
      },
      {
        id: 'law',
        title: 'Law and disputes',
        body: [
          'These terms are governed by the laws of India. We will first try to settle any dispute by talking to you. If that fails, the courts of India have jurisdiction.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes to these terms',
        body: [
          'We may update these terms. The date at the top shows the latest version. For important changes we will tell restaurants in the dashboard or by email before they take effect. Continuing to use MyBawarchi after a change means you accept it.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        body: [`Questions about these terms: ${CONTACT_EMAIL}.`],
      },
    ],
  },

  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    lead: `How ${COMPANY} collects, uses and protects personal data in MyBawarchi, and the choices you have. We follow India's Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.`,
    sections: [
      {
        id: 'scope',
        title: 'Who this covers',
        body: [
          `This policy covers restaurant owners and staff who use partner.mybawarchi.com, guests who use app.mybawarchi.com, and visitors to mybawarchi.com. ${COMPANY} decides how this data is used.`,
          'Each restaurant also sees the orders and details of the guests who order from it, and is responsible for how it uses them.',
        ],
      },
      {
        id: 'collect',
        title: 'What we collect',
        body: [
          'From restaurants:',
          {
            list: [
              'owner and staff names, email addresses, phone numbers and passwords (stored only as a secure hash);',
              'restaurant details such as name, address, logo, menu, prices, tables, stock and coupons;',
              'plan payment records: amount, date, status and the PhonePe transaction reference. Card, UPI and bank details go straight to PhonePe and never reach us.',
            ],
          },
          'From guests:',
          {
            list: [
              'name and mobile number, and your email and profile picture if you sign in with Google;',
              'orders, the restaurant and table they were placed at, favourites, coupon use and reviews.',
            ],
          },
          'From everyone: basic technical data such as IP address, browser and device type, and error logs, which keep the service secure and working.',
        ],
      },
      {
        id: 'use',
        title: 'How we use it',
        body: [
          {
            list: [
              'to run the service: show menus, send orders to the kitchen, keep accounts signed in, and show reports;',
              'to take plan payments and keep billing records;',
              'to send service messages such as order updates, password resets and plan reminders;',
              'to keep MyBawarchi secure, prevent fraud and fix problems;',
              'to meet legal duties, such as tax records.',
            ],
          },
          'We do not sell personal data, and we do not use it for advertising.',
        ],
      },
      {
        id: 'share',
        title: 'Who we share it with',
        body: [
          {
            list: [
              'The restaurant you order from: your name, phone number and order, so it can serve you.',
              'PhonePe, to process plan payments.',
              'Google, only if you choose to sign in with Google.',
              'Cloudinary, which stores and serves the images uploaded to menus and profiles.',
              'Our email provider, to send service emails.',
              'Our hosting provider, whose servers run MyBawarchi.',
              'Government or law enforcement bodies, when the law requires it.',
            ],
          },
          'These providers may only use the data to provide their service to us.',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies and local storage',
        body: [
          'The apps store a sign-in token and a few settings in your browser so you stay signed in. We do not use advertising or tracking cookies.',
        ],
      },
      {
        id: 'keep',
        title: 'How long we keep it',
        body: [
          'We keep account data while the account is open. When an account is closed we delete or anonymise its personal data within 90 days, except records the law requires us to keep longer, such as payment and tax records (usually up to 8 years).',
        ],
      },
      {
        id: 'security',
        title: 'Security',
        body: [
          'Data travels over encrypted HTTPS connections, passwords are hashed, and access to our servers and database is restricted. No system is perfectly secure; if a breach affects your data, we will tell you and the authorities as the law requires.',
        ],
      },
      {
        id: 'rights',
        title: 'Your rights',
        body: [
          'You can ask us to:',
          {
            list: [
              'tell you what personal data we hold about you and how we use it;',
              'correct or update it;',
              'delete it, or close your account;',
              'withdraw a consent you gave.',
            ],
          },
          `Write to ${CONTACT_EMAIL} from the email or phone number on your account. We reply within 30 days. Guests can also ask the restaurant they ordered from about the data it holds.`,
        ],
      },
      {
        id: 'children',
        title: 'Children',
        body: [
          'MyBawarchi is not meant for children under 18 to use on their own. A child may order with a parent or guardian.',
        ],
      },
      {
        id: 'grievance',
        title: 'Grievance Officer',
        body: [
          `For any complaint about your personal data, contact our Grievance Officer at ${CONTACT_EMAIL}. We acknowledge complaints within 48 hours and resolve them within 30 days. If you are not satisfied, you may approach the Data Protection Board of India.`,
        ],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        body: [
          'We may update this policy. The date at the top shows the latest version, and we will tell users about important changes.',
        ],
      },
    ],
  },

  refunds: {
    slug: 'refund-policy',
    title: 'Refund and Cancellation Policy',
    lead: 'How cancellations and refunds work for MyBawarchi plan payments.',
    sections: [
      {
        id: 'plans',
        title: 'Plan payments',
        body: [
          'A MyBawarchi plan is paid for one period at a time (for example one month), in advance. Plans do not renew automatically, so there is nothing to cancel: if you do not renew, the plan simply ends on its end date.',
        ],
      },
      {
        id: 'refund',
        title: 'When we refund',
        body: [
          {
            list: [
              'If you were charged twice for the same period, or charged but your plan did not start, we refund the extra or failed payment in full.',
              'Payments for a period that has already started are otherwise not refundable, including when you stop using MyBawarchi part way through a period.',
            ],
          },
        ],
      },
      {
        id: 'how',
        title: 'How to ask for a refund',
        body: [
          `Write to ${CONTACT_EMAIL} with your restaurant name, the account email, and the payment date or PhonePe transaction ID. We reply within 2 working days.`,
          'Approved refunds go back to the original payment method through PhonePe within 5 to 7 working days. Your bank may take a few more days to show it.',
        ],
      },
      {
        id: 'failed',
        title: 'Failed or pending payments',
        body: [
          'If money left your account but the payment shows as failed, it is usually returned automatically by PhonePe or your bank within 5 to 7 working days. If it is not, write to us and we will follow it up.',
        ],
      },
      {
        id: 'food',
        title: 'Food orders',
        body: [
          'Guests pay restaurants directly for their food, so refunds and cancellations of food orders are decided by the restaurant. Please speak to the restaurant about them.',
        ],
      },
    ],
  },
};
