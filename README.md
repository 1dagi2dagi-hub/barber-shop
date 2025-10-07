# Barber Shop Management System

A modern, multilingual barber shop management system built with React, TypeScript, Material-UI, and Redux. This application provides a complete solution for barber shop owners and customers, with features for booking appointments, managing loyalty programs, and viewing analytics.

## Features

- **Multi-language Support**: Available in Amharic, Oromiffa, Tigrigna, and English
- **Appointment Booking**: Easy-to-use booking system for customers
- **Loyalty Program**: Track customer visits and reward loyal customers
- **Dashboard & Analytics**: Monitor business performance with visual charts
- **Responsive Design**: Works on desktop and mobile devices

## Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd barber-shop-app
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Project Structure

```
src/
├── assets/           # Images, icons, and other static assets
├── components/       # Reusable UI components
│   └── layout/       # Layout components like MainLayout
├── i18n/             # Internationalization configuration
│   └── locales/      # Translation files (am.json, en.json, om.json, ti.json)
├── pages/            # Page components
│   ├── BookingPage.tsx
│   ├── DashboardPage.tsx
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   └── LoyaltyPage.tsx
├── store/            # Redux store configuration
│   └── slices/       # Redux slices for different features
├── App.tsx           # Main App component with routing
└── index.tsx         # Entry point
```

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm test`: Launches the test runner
- `npm run build`: Builds the app for production
- `npm run eject`: Ejects from Create React App configuration

## Technologies Used

- **React**: UI library
- **TypeScript**: Type-safe JavaScript
- **Redux Toolkit**: State management
- **Material-UI**: Component library
- **React Router**: Navigation
- **i18next**: Internationalization
- **Chart.js**: Data visualization

## Multilingual Support

The application supports four languages:

- Amharic (አማርኛ)
- Oromiffa (Afaan Oromoo)
- Tigrigna (ትግርኛ)
- English

Users can switch languages from the language menu in the application header.

## Authentication

The application includes a login and registration system. For demo purposes, any valid-looking credentials will work.

## Deployment

To deploy the application to production:

1. Build the production version:
   ```
   npm run build
   ```

2. Deploy the contents of the `build` folder to your web server or hosting service.

## Future Enhancements

- Online payment integration
- Staff management
- Inventory tracking
- SMS/Email notifications
- Customer reviews and ratings

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For any questions or support, please contact [your-email@example.com](mailto:your-email@example.com).