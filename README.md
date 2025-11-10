# Sangu Time - Admin Dashboard

Admin application for the Sangu Time Daily Catering Platform, built with Vue.js 3 following clean architecture principles and modern web development best practices.

## 🚀 Features

### Core Functionality
- **Dashboard Overview** - Real-time platform statistics and insights
- **User Management** - View, manage, and control user accounts
- **Restaurant Management** - Restaurant verification and oversight
- **Order Management** - Monitor and manage all platform orders
- **Wallet Management** - Financial oversight and wallet operations
- **Support System** - Handle customer support requests via chat
- **Review Moderation** - Content moderation and quality control

### Technical Features
- **Modern Vue.js 3** with Composition API
- **TypeScript Ready** architecture (though currently in JavaScript)
- **Responsive Design** with Tailwind CSS
- **State Management** with Pinia
- **Route Protection** with role-based access control
- **API Integration** with centralized service layer
- **Component Reusability** with clean component architecture
- **Toast Notifications** for user feedback
- **Loading States** and error handling
- **Form Validation** utilities
- **File Upload** capabilities

## 🏗️ Architecture

### Project Structure
```
src/
├── assets/                 # Static assets
│   ├── images/            # Image files
│   ├── icons/             # Icon files
│   └── styles/            # CSS and styling
├── components/            # Vue components
│   ├── common/            # Shared reusable components
│   ├── auth/              # Authentication components
│   └── admin/             # Admin-specific components
├── composables/           # Vue composables
├── layouts/               # Layout components
├── router/                # Vue Router configuration
├── services/              # API service layer
├── stores/                # Pinia stores
├── utils/                 # Utility functions
├── views/                 # Page components
│   ├── auth/              # Authentication pages
│   ├── admin/             # Admin pages
│   └── error/             # Error pages
├── App.vue                # Root component
└── main.js                # Application entry point
```

### Technology Stack
- **Framework**: Vue.js 3.4+
- **Build Tool**: Vite 5.0+
- **Styling**: Tailwind CSS 3.4+
- **State Management**: Pinia 2.1+
- **Routing**: Vue Router 4.2+
- **HTTP Client**: Axios 1.6+
- **UI Components**: Headless UI + Custom Components
- **Icons**: Heroicons
- **Form Validation**: Yup 1.4+

## 📦 Installation

### Prerequisites
- Node.js 18.0+
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Configuration**

   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api/v1
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Access the application**

   Open your browser and navigate to `http://localhost:3001`

## 🔧 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format
```

### Development Workflow

1. **Feature Development**
   - Create components in appropriate directories
   - Follow Vue.js Composition API patterns
   - Use TypeScript where possible
   - Write reusable and testable code

2. **State Management**
   - Use Pinia stores for application state
   - Keep stores focused and modular
   - Use composables for reusable logic

3. **API Integration**
   - Use the centralized service layer
   - Handle loading and error states properly
   - Implement proper error handling

4. **Styling**
   - Use Tailwind CSS utility classes
   - Follow the established design system
   - Maintain responsive design principles

## 🔐 Authentication

The application uses JWT-based authentication with role-based access control:

### User Roles
- **Admin**: Full platform access and management capabilities
- **Merchant**: Restaurant management capabilities
- **Customer**: Ordering and account management

### Route Protection
- Public routes: Login, Register
- Protected routes: All admin functionality
- Role-based access: Each role has specific route access

## 🎨 Design System

### Color Palette
- **Primary**: Blue (blue-500, blue-600)
- **Secondary**: Teal (secondary-500, secondary-600)
- **Success**: Green (green-500)
- **Warning**: Yellow (yellow-500)
- **Error**: Red (red-500)
- **Neutral**: Gray scale (gray-50 to gray-900)

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Font weights 600-700
- **Body**: Font weight 400
- **Responsive**: Scalable with accessibility in mind

### Components
- **Buttons**: Multiple variants and sizes
- **Forms**: Consistent styling and validation
- **Cards**: Flexible layout containers
- **Modals**: Reusable dialog components
- **Notifications**: Toast system for user feedback

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

### Mobile Adaptations
- Collapsible sidebar navigation
- Touch-friendly interface elements
- Optimized forms for mobile input
- Responsive tables and data displays

## 🔌 API Integration

### Base Configuration
- **Base URL**: Configurable via environment variables
- **Authentication**: Bearer token in headers
- **Error Handling**: Centralized error management
- **Response Format**: Consistent JSON structure

### Service Layer
Organized API services for different modules:
- `auth.service.js` - Authentication endpoints
- `admin.service.js` - Admin-specific endpoints
- `restaurant.service.js` - Restaurant management
- Additional services as needed

## 🧪 Testing

### Testing Strategy
- **Unit Tests**: Component logic and utilities
- **Integration Tests**: Component interactions
- **E2E Tests**: Critical user journeys

### Testing Tools (Recommended)
- **Vitest**: Unit and integration testing
- **Vue Test Utils**: Component testing
- **Cypress**: End-to-end testing
- **Testing Library**: User-centric testing approach

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Build Output
- **Dist Directory**: Optimized production build
- **Asset Optimization**: Minified and compressed
- **Source Maps**: Available for debugging

### Deployment Options
- **Static Hosting**: Vercel, Netlify, GitHub Pages
- **CDN**: Cloudflare for global distribution
- **Traditional Hosting**: Any web server

### Environment Variables
- `VITE_API_BASE_URL`: Backend API URL
- Additional environment variables as needed

## 📊 Performance

### Optimization Features
- **Code Splitting**: Route-based lazy loading
- **Tree Shaking**: Unused code elimination
- **Image Optimization**: Lazy loading and compression
- **Bundle Analysis**: Built-in bundle analyzer

### Performance Metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s

## 🛡️ Security

### Security Features
- **JWT Authentication**: Secure token-based auth
- **Route Guards**: Protected routes and role access
- **Input Validation**: Client-side validation
- **XSS Protection**: Content sanitization
- **HTTPS Required**: Production security requirement

### Best Practices
- Secure token storage
- Input sanitization
- Role-based permissions
- Error message sanitization

## 🔄 Browser Support

### Supported Browsers
- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

### Modern Features
- ES6+ JavaScript features
- CSS Grid and Flexbox
- Modern Web APIs
- Progressive Enhancement

## 📝 Contributing

### Development Guidelines
1. **Code Style**: Follow established patterns
2. **Component Structure**: Single responsibility principle
3. **State Management**: Proper Pinia usage
4. **API Calls**: Use service layer
5. **Error Handling**: Proper error boundaries
6. **Testing**: Write tests for new features

### Git Workflow
1. Create feature branches from main
2. Write descriptive commit messages
3. Include tests for new functionality
4. Update documentation as needed
5. Submit pull requests for review

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Getting Help
- **Documentation**: This README and inline code comments
- **Issues**: GitHub issue tracker
- **Discussions**: GitHub discussions for questions

### Common Issues
1. **Build Failures**: Check Node.js version and dependencies
2. **API Errors**: Verify backend connection and environment variables
3. **Styling Issues**: Ensure Tailwind CSS is properly configured
4. **Routing Problems**: Check route guards and authentication state

## 🗺️ Roadmap

### Upcoming Features
- **Enhanced Analytics**: Detailed platform insights
- **Real-time Updates**: WebSocket integration
- **Advanced Filtering**: Improved data filtering
- **Bulk Operations**: Batch processing capabilities
- **Export Features**: Data export functionality
- **Mobile App**: Progressive Web App (PWA)

### Technical Improvements
- **TypeScript Migration**: Full TypeScript adoption
- **Testing Coverage**: Comprehensive test suite
- **Performance Optimization**: Bundle size reduction
- **Accessibility**: WCAG compliance improvements
- **Internationalization**: Multi-language support

---

Built with ❤️ for the Sangu Time Daily Catering Platform