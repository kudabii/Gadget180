# Gadget180°

Gadget180° is a responsive e-commerce website for browsing and purchasing gadgets, including smartphones, laptops, audio devices, smartwatches and accessories.

The project was built with React to practise frontend development, state management, routing and payment integration.

## Features

- Product browsing by category
- Product search with debouncing
- Product filtering by brand, category and price
- Product sorting and pagination
- URL-based filters and pagination
- Product details pages
- New arrivals and special offers
- Shopping cart and quantity management
- Wishlist management
- User registration and login
- Remember Me functionality
- Guest checkout
- Protected order history
- Nationwide delivery fee calculation
- Searchable state dropdown
- Free store pickup option
- Paystack test-mode payment integration
- Order confirmation and downloadable PDF receipts
- Customer support and informational pages
- Interactive FAQ accordion
- Responsive design

## Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Router
- React Context API
- Lucide React
- Paystack Inline JS
- jsPDF
- LocalStorage and SessionStorage

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Install the dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory and add your Paystack test public key:

```env
VITE_PAYSTACK_PUBLIC_KEY=your_paystack_test_public_key
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL displayed in your terminal.

## State Management

The React Context API is used to manage authentication, shopping cart items, wishlist items and order history across the application.

LocalStorage and SessionStorage are used to persist data within the browser.

## Payment Integration

The checkout process integrates Paystack in test mode. Users can simulate payments, view order confirmations and download PDF receipts.

Delivery charges are calculated based on the selected Nigerian state. Free store pickup is also available as a demonstration option.

## Project Limitations

Gadget180° is a frontend-only demonstration project.

- Authentication is managed locally in the browser.
- Account information is not synchronised across devices.
- No backend server or central database is connected.
- Payments are processed in test mode only.
- The contact form simulates message submission.
- No physical products are sold or delivered.

Users should only provide fictional personal information and test payment details.

## Future Improvements

- Backend and database integration
- Production-level authentication
- Cross-device data synchronisation
- Inventory management
- Order tracking
- Functional customer support system

## Author

Developed by Khalid Okorejior as a frontend development portfolio project.
