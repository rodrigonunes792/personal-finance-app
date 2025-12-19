# Personal Finance App

[![Angular](https://img.shields.io/badge/Angular-19-DD0031?logo=angular&logoColor=white)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A modern, feature-rich personal finance management application built with Angular 19, featuring standalone components, reactive forms, real-time charts, and PWA capabilities.

**Author:** Rodrigo Nunes

## ✨ Features

### Financial Management
- ✅ **Dashboard Overview** - Visual summary of finances
- ✅ **Transaction Management** - Add, edit, delete transactions
- ✅ **Category Management** - Custom categories with icons and colors
- ✅ **Budget Planning** - Set and track monthly budgets
- ✅ **Financial Goals** - Create and monitor savings goals
- ✅ **Recurring Transactions** - Automate regular income/expenses
- ✅ **Multi-Account Support** - Manage multiple bank accounts
- ✅ **Multi-Currency** - Support for different currencies

### Analytics & Reports
- ✅ **Income vs Expenses** - Visual comparison charts
- ✅ **Category Breakdown** - Spending by category
- ✅ **Trend Analysis** - Monthly/yearly trends
- ✅ **Budget Progress** - Track budget utilization
- ✅ **Custom Reports** - Generate custom date range reports
- ✅ **Export Data** - Export to PDF and Excel

### User Experience
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Dark Mode** - Toggle between light and dark themes
- ✅ **PWA Support** - Install as native app
- ✅ **Offline Mode** - Work without internet connection
- ✅ **Real-time Updates** - Instant UI updates
- ✅ **Search & Filter** - Advanced transaction filtering
- ✅ **Data Visualization** - Interactive charts and graphs

### Technical Features
- ✅ **Angular 19** - Latest Angular with standalone components
- ✅ **Signals** - Modern reactive state management
- ✅ **Reactive Forms** - Type-safe form handling
- ✅ **Lazy Loading** - Optimized bundle size
- ✅ **Service Workers** - PWA functionality
- ✅ **IndexedDB** - Client-side data persistence
- ✅ **RxJS** - Reactive programming
- ✅ **Angular Material** - Material Design components
- ✅ **Chart.js** - Beautiful data visualizations
- ✅ **Jasmine + Karma** - Comprehensive testing

## 🛠️ Technology Stack

- **Angular 19** - Modern web framework
- **TypeScript 5.7** - Type-safe development
- **Angular Material** - UI component library
- **Chart.js / ng2-charts** - Data visualization
- **RxJS** - Reactive programming
- **Angular PWA** - Progressive Web App
- **IndexedDB / Dexie.js** - Client-side storage
- **SCSS** - Styling
- **Jasmine** - Testing framework
- **Karma** - Test runner

## 📋 Prerequisites

- Node.js 18+ and npm
- Angular CLI 19+

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/rodrigonunes792/personal-finance-app.git
cd personal-finance-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### 4. Build for Production

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

### 5. Run Tests

```bash
# Unit tests
ng test

# E2E tests
ng e2e
```

## 📚 Project Structure

```
personal-finance-app/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   ├── interceptors/
│   │   │   │   └── http.interceptor.ts
│   │   │   └── services/
│   │   │       ├── storage.service.ts
│   │   │       ├── theme.service.ts
│   │   │       └── currency.service.ts
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   │   ├── header/
│   │   │   │   ├── sidebar/
│   │   │   │   └── chart/
│   │   │   ├── directives/
│   │   │   └── pipes/
│   │   │       ├── currency-format.pipe.ts
│   │   │       └── date-format.pipe.ts
│   │   ├── features/
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── dashboard.component.html
│   │   │   │   └── dashboard.component.scss
│   │   │   ├── transactions/
│   │   │   │   ├── transaction-list/
│   │   │   │   ├── transaction-form/
│   │   │   │   └── transaction-detail/
│   │   │   ├── categories/
│   │   │   │   └── category-manager/
│   │   │   ├── budgets/
│   │   │   │   ├── budget-list/
│   │   │   │   └── budget-form/
│   │   │   ├── reports/
│   │   │   │   └── reports.component.ts
│   │   │   └── settings/
│   │   │       └── settings.component.ts
│   │   ├── app.component.ts
│   │   ├── app.routes.ts
│   │   └── app.config.ts
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── styles/
│   │   ├── _variables.scss
│   │   ├── _themes.scss
│   │   └── styles.scss
│   ├── index.html
│   ├── main.ts
│   └── manifest.webmanifest
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## 🎯 Key Features in Detail

### Dashboard

The dashboard provides a comprehensive overview:
- Current balance across all accounts
- Monthly income and expenses
- Budget utilization
- Recent transactions
- Spending by category (pie chart)
- Income vs expenses trend (line chart)
- Quick actions for common tasks

### Transaction Management

Comprehensive transaction handling:
- Add income and expense transactions
- Categorize transactions
- Add notes and tags
- Attach receipts (future feature)
- Recurring transactions
- Bulk import from CSV
- Advanced search and filtering

### Budget Planning

Set and track budgets:
- Monthly budget limits by category
- Visual progress indicators
- Overspending alerts
- Budget vs actual comparison
- Historical budget performance

### Reports & Analytics

Detailed financial insights:
- Income statement
- Expense breakdown
- Category analysis
- Trend analysis
- Custom date range reports
- Export to PDF/Excel
- Printable reports

### Multi-Currency Support

Handle multiple currencies:
- Set preferred currency
- Automatic currency conversion
- Exchange rate updates
- Multi-currency transactions
- Currency-specific formatting

## 🔧 Configuration

### Environment Variables

Configure in `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  appName: 'Personal Finance',
  version: '1.0.0',
  defaultCurrency: 'USD',
  apiUrl: 'http://localhost:3000/api', // If using backend
};
```

### Theme Customization

Customize colors in `src/styles/_variables.scss`:

```scss
$primary-color: #1976d2;
$accent-color: #ff4081;
$warn-color: #f44336;
$success-color: #4caf50;
$background-light: #fafafa;
$background-dark: #303030;
```

### PWA Configuration

Configure PWA in `src/manifest.webmanifest`:

```json
{
  "name": "Personal Finance App",
  "short_name": "Finance",
  "theme_color": "#1976d2",
  "background_color": "#fafafa",
  "display": "standalone",
  "scope": "/",
  "start_url": "/",
  "icons": [
    {
      "src": "assets/icons/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png"
    }
  ]
}
```

## 📱 PWA Features

### Install as App

Users can install the app on their devices:
- Desktop: Click install button in browser
- Mobile: Add to home screen
- Works offline with service workers

### Offline Functionality

The app works offline using:
- Service Workers for caching
- IndexedDB for data storage
- Background sync for pending changes

## 🧪 Testing

### Unit Tests

```bash
# Run all tests
ng test

# Run with coverage
ng test --code-coverage

# Run specific test
ng test --include='**/transaction.component.spec.ts'
```

### E2E Tests

```bash
# Run E2E tests
ng e2e
```

## 🚀 Deployment

### Deploy to Firebase

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase
firebase init

# Deploy
firebase deploy
```

### Deploy to Netlify

```bash
# Build the app
ng build --configuration production

# Deploy to Netlify
# Drag and drop the dist folder to Netlify
```

### Deploy with Docker

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build -- --configuration production

FROM nginx:alpine
COPY --from=build /app/dist/personal-finance-app/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 📊 Data Model

### Transaction

```typescript
interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  currency: string;
  category: string;
  date: Date;
  description: string;
  account: string;
  tags: string[];
  recurring?: RecurringConfig;
}
```

### Budget

```typescript
interface Budget {
  id: string;
  category: string;
  amount: number;
  period: 'monthly' | 'yearly';
  startDate: Date;
  endDate?: Date;
}
```

### Category

```typescript
interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  icon: string;
  color: string;
  parent?: string;
}
```

## 🎨 Theming

The app supports light and dark themes:

```typescript
// Toggle theme
themeService.toggleTheme();

// Set specific theme
themeService.setTheme('dark');

// Get current theme
const currentTheme = themeService.getCurrentTheme();
```

## 🔐 Security

- **Client-side encryption** - Sensitive data encrypted
- **Secure storage** - IndexedDB with encryption
- **No backend required** - All data stored locally
- **Privacy-focused** - No data sent to servers
- **HTTPS only** - Force secure connections in production

## 📈 Performance

- **Lazy Loading** - Routes loaded on demand
- **OnPush Change Detection** - Optimized rendering
- **Virtual Scrolling** - Handle large transaction lists
- **Service Workers** - Cache static assets
- **Tree Shaking** - Remove unused code
- **AOT Compilation** - Faster startup time

## 🚧 Roadmap

- [ ] Add receipt scanning with OCR
- [ ] Implement bank account sync
- [ ] Add investment tracking
- [ ] Create mobile apps (Ionic/Capacitor)
- [ ] Add bill reminders
- [ ] Implement shared budgets
- [ ] Add cryptocurrency support
- [ ] Create financial advisor chatbot
- [ ] Add tax calculation features
- [ ] Implement data backup to cloud

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Rodrigo Nunes**

- GitHub: [@rodrigonunes792](https://github.com/rodrigonunes792)
- LinkedIn: [Rodrigo Nunes](https://www.linkedin.com/in/rodrigonunes79/)

## 🙏 Acknowledgments

- Angular team for the amazing framework
- Angular Material team for beautiful components
- Chart.js contributors
- Open source community

---

⭐ If you find this project useful, please consider giving it a star!
