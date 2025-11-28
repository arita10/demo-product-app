# Handmade Products Store - Demo Web App

A full-featured product management web application built with React and Vite. This demo showcases a complete CRUD (Create, Read, Update, Delete) system for managing handmade products with user authentication.

## Features

### Authentication System
- User login and registration
- Session management with localStorage
- Protected routes (requires authentication)
- Demo account available for testing

### Product Management
- **View Products**: Browse all products in a responsive grid layout
- **Product Details**: View detailed information about each product
- **Add Products**: Create new products with complete information
- **Edit Products**: Update existing product information
- **Delete Products**: Remove products with confirmation
- **Search**: Search products by name or description
- **Filter**: Filter products by category
- **Stock Management**: Track inventory levels with low stock warnings

### User Interface
- Modern, responsive design
- Mobile-friendly layout
- Smooth animations and transitions
- Professional color scheme
- Intuitive navigation
- Form validation with error messages
- Image preview for products

## Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **localStorage** - Data persistence
- **CSS3** - Styling with custom properties
- **ESLint** - Code quality

## Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+ (recommended)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Default Login Credentials

Use these credentials to test the application:

- **Username**: `demo`
- **Password**: `demo123`

Or create a new account using the registration form.

## Project Structure

```
demo-product-app/
├── src/
│   ├── components/          # Reusable components
│   │   └── ProductForm.jsx  # Add/Edit product form
│   ├── context/             # React context providers
│   │   └── AuthContext.jsx  # Authentication context
│   ├── pages/               # Main page components
│   │   ├── Login.jsx        # Login/Register page
│   │   ├── ProductList.jsx  # Products listing page
│   │   └── ProductDetail.jsx # Product details page
│   ├── utils/               # Utility functions
│   │   └── productStorage.js # localStorage operations
│   ├── App.jsx              # Main application component
│   ├── App.css              # Application styles
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── index.html              # HTML template
├── package.json            # Project dependencies
└── vite.config.js          # Vite configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Product Data
Each product includes:
- Name
- Description
- Price
- Category
- Stock quantity
- Image URL
- Creation/update timestamps

### Sample Products
The application comes with 6 pre-loaded sample products across different categories:
- Kitchenware
- Fashion
- Accessories
- Home Decor

### Data Persistence
All data (users and products) is stored in the browser's localStorage, so:
- Data persists across browser sessions
- No backend server required
- Easy to reset by clearing browser data

## Customization

### Adding New Categories
Edit [src/components/ProductForm.jsx](src/components/ProductForm.jsx) and modify the `categories` array.

### Changing Color Scheme
Edit [src/App.css](src/App.css) and modify the CSS custom properties in the `:root` selector.

### Adding More Sample Products
Edit [src/utils/productStorage.js](src/utils/productStorage.js) and modify the `sampleProducts` array in the `initializeProducts` function.

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Security Notes

This is a demo application using localStorage for simplicity. For production use, you should:
- Never store passwords in plain text
- Use proper backend authentication
- Implement HTTPS
- Add proper input sanitization
- Use secure session management

## License

This is a demo project for educational purposes.

## Support

For issues or questions, please refer to the project documentation or create an issue in the repository.
