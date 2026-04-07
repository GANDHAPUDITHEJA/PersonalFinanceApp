# Personal Finance Companion Mobile App

A beautiful and intuitive mobile app for tracking personal finances, managing transactions, setting savings goals, and gaining insights into spending habits.

## 📱 Features

### ✅ Implemented Features

1. **Home Dashboard**
   - Current balance display with visual clarity
   - Total income and expenses summary
   - Savings progress indicator
   - Top spending categories with visual bars
   - Recent transactions list
   - Beautiful gradient card design

2. **Transaction Tracking**
   - Add, edit, and delete transactions
   - Support for income and expense types
   - Categorization (Rent, Groceries, Transportation, etc.)
   - Date tracking with custom date selection
   - Notes/descriptions for each transaction
   - Filter by type (All, Income, Expense)
   - Search functionality across transactions
   - Long-press to delete with confirmation

3. **Savings Goals Feature**
   - Create and manage multiple savings goals
   - Track progress with visual progress bars
   - Add contributions to goals with quick amount buttons
   - Deadline tracking with days countdown
   - Goal completion celebrations
   - Edit and delete goals
   - Visual indicators for completed and overdue goals

4. **Insights & Analytics**
   - Period selection (Week, Month, Year)
   - Spending trend comparison with previous period
   - Category-wise breakdown with percentages
   - Daily average spending
   - Average transaction amount
   - Transaction frequency statistics
   - Savings rate calculation
   - Highest spending category highlight

5. **User Experience**
   - Smooth navigation with bottom tabs
   - Beautiful color-coded UI (income green, expense red)
   - Empty states for better first-time experience
   - Loading states
   - Confirmation dialogs for destructive actions
   - Responsive design for different screen sizes
   - Touch-friendly interface with large tap targets

6. **Data Persistence**
   - Local storage using AsyncStorage
   - Automatic data saving
   - Sample data for first-time users
   - Data persists across app restarts

## 🏗️ Architecture & Code Structure

```
PersonalFinanceApp/
├── App.js                          # Main app with navigation setup
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js          # Dashboard with overview
│   │   ├── TransactionsScreen.js  # Transaction management
│   │   ├── GoalsScreen.js         # Savings goals tracking
│   │   └── InsightsScreen.js      # Analytics and insights
│   └── context/
│       └── TransactionContext.js  # Global state management
├── package.json
└── README.md
```

### State Management
- **Context API**: Used React Context for global state management
- **AsyncStorage**: Local persistence for transactions and goals
- **Hooks**: useState, useEffect, useContext for reactive updates

### Design Patterns
- Component-based architecture
- Separation of concerns (UI and business logic)
- Reusable components and styles
- Consistent color scheme and spacing
- Mobile-first responsive design

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator or Expo Go app on your phone

### Installation

1. **Extract the project** (if you received a zip file)
   ```bash
   unzip PersonalFinanceApp.zip
   cd PersonalFinanceApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - **iOS**: Press `i` in terminal or scan QR code with Camera app
   - **Android**: Press `a` in terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in terminal

### Quick Start Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (Mac only)
npm run ios

# Run on web browser
npm run web
```

## 📖 Usage Guide

### Adding a Transaction
1. Navigate to "Transactions" tab
2. Tap the "+" button at bottom-right
3. Select Income or Expense type
4. Enter amount
5. Choose a category
6. Add optional notes
7. Tap "Add Transaction"

### Creating a Savings Goal
1. Navigate to "Goals" tab
2. Tap the "+" button
3. Enter goal title (e.g., "Emergency Fund")
4. Set target amount
5. Set deadline date
6. Tap "Create Goal"

### Adding Contributions to a Goal
1. Tap the "+" icon on any goal card
2. Enter contribution amount or use quick amount buttons
3. Tap "Add Contribution"

### Viewing Insights
1. Navigate to "Insights" tab
2. Select period (Week/Month/Year)
3. View spending trends, category breakdowns, and statistics

## 🎨 Design Decisions

### Color Scheme
- **Primary**: Indigo (#4F46E5) - Professional and trustworthy
- **Income**: Green (#10B981) - Positive growth
- **Expense**: Red (#EF4444) - Attention to spending
- **Background**: Light Gray (#F3F4F6) - Clean and minimal

### Typography
- System fonts for best native feel
- Clear hierarchy with font sizes
- Bold weights for important numbers

### User Experience
- Bottom navigation for easy thumb access
- FAB (Floating Action Button) for primary actions
- Swipe and long-press gestures
- Immediate visual feedback
- Confirmation for destructive actions

## 🔧 Technologies Used

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Bottom Tabs)
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **Icons**: Expo Vector Icons (Ionicons)
- **Date Handling**: JavaScript Date API

## 📊 Sample Data

The app comes with sample data for demonstration:
- Initial balance showing income and expenses
- A few sample transactions across different categories
- One sample savings goal (Emergency Fund)

You can delete all sample data and start fresh, or build upon it.

## 🎯 Future Enhancements (Optional)

While not implemented in this version, the app architecture supports:
- Dark mode toggle
- Budget limits and alerts
- Recurring transactions
- Data export (CSV/PDF)
- Biometric authentication
- Multi-currency support
- Cloud sync
- Charts and graphs
- Bill reminders
- Shared goals

## 🐛 Known Limitations

- Date picker uses text input (can be enhanced with native date picker)
- No backend integration (local storage only)
- No user authentication
- Limited to single device
- No data backup/restore

## 📱 Testing Recommendations

1. **Transaction Flow**: Add, edit, delete transactions
2. **Goal Management**: Create goals, add contributions, track progress
3. **Data Persistence**: Close and reopen app to verify data saves
4. **Filter & Search**: Test transaction filters and search
5. **Period Switching**: Change periods in Insights to verify calculations
6. **Edge Cases**: Try zero amounts, future dates, goal completion

## 💡 Implementation Highlights

### Product Thinking
- Focused on daily money habits rather than complex banking
- Simple, engaging goal system instead of rigid budgets
- Visual progress indicators for motivation
- Quick insights without overwhelming detail

### Mobile-First Design
- Touch-friendly buttons and spacing
- Bottom navigation for thumb zone
- Minimal scrolling on main screens
- Clear visual hierarchy
- Responsive to different screen sizes

### Code Quality
- Clean, readable component structure
- Consistent naming conventions
- Proper error handling
- Performance optimized (avoid unnecessary re-renders)
- Well-organized file structure

## 📄 License

This project is created for assessment purposes.

## 👨‍💻 Developer Notes

### Assumptions Made
- Single user per device (no multi-user support)
- Indian Rupee (₹) as currency
- English language only
- Monthly/weekly patterns for insights
- Mobile screen sizes (not optimized for tablets)

### Technical Decisions
- **Expo over bare React Native**: Faster development, easier testing
- **Context over Redux**: Simpler state management for app size
- **AsyncStorage over SQLite**: Sufficient for current data volume
- **Bottom tabs over drawer**: Better mobile UX for primary navigation

### Time Spent
- Planning & Design: ~2 hours
- Home Dashboard: ~1.5 hours
- Transaction Management: ~2 hours
- Goals Feature: ~1.5 hours
- Insights Screen: ~2 hours
- Polish & Testing: ~1 hour
- **Total: ~10 hours**

## 🤝 Contact

For questions or clarifications about this implementation, please reach out through the provided channels.

---

**Note**: This app demonstrates mobile development skills including state management, navigation, data persistence, user experience design, and clean code practices. It showcases thoughtful product thinking and implementation quality over feature quantity.
