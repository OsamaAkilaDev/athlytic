# Athlytic - Fitness Tracking Mobile App

A comprehensive fitness tracking application built with Next.js and React, designed to help users monitor their health metrics, workouts, diet, and overall fitness progress. The app features Android mobile support through Capacitor.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Development](#development)
- [Building & Deployment](#building--deployment)
- [Key Components](#key-components)
- [Database Schema](#database-schema)
- [Mobile Development](#mobile-development)

## ✨ Features

### Core Features

- **Dashboard**: Real-time display of daily progress including steps, water intake, sleep hours, and calories burned
- **Workout Tracking**: Browse and track active workout plans with progress indicators
  - View routine workouts with week/day progress
  - Featured workout recommendations
  - Exercise library with calorie burn information
- **Diet Management**: Comprehensive nutrition tracking
  - Calorie intake monitoring with daily goals (2000 kcal default)
  - Meal logging and specifications
  - Calendar-based view of dietary history
- **User Profile**: Personal fitness statistics and lifetime achievements
  - User information (age, height, weight)
  - Lifetime statistics (total steps, calories burned, workouts completed, distance covered)
  - Join date tracking

### Technical Features

- **Step Counter**: Real-time step tracking with 30-second update interval
- **Data Persistence**: Local database using Dexie.js with IndexedDB
- **Dark-themed UI**: Modern, accessible interface optimized for mobile
- **Cross-platform**: Web app deployable to Android via Capacitor
- **Responsive Design**: Mobile-first UI with Tailwind CSS

## 🗂️ Project Structure

```
my-app/
├── app/
│   ├── (main)/                 # Main authenticated routes
│   │   ├── page.tsx           # Dashboard/Home page
│   │   ├── diet/              # Diet tracker page
│   │   ├── train/             # Workout training page
│   │   └── profile/           # User profile page
│   ├── (other)/               # Other routes
│   │   └── chat-bot/          # Chat features (if applicable)
│   ├── welcome/               # Onboarding/sign-up page
│   ├── components/            # Reusable React components
│   ├── constants/             # Application constants (meals data)
│   ├── databases/             # Database logic and schemas
│   ├── hooks/                 # Custom React hooks (useSteps)
│   ├── utils/                 # Utility functions (date formatting)
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
├── public/
│   └── excercises/            # Exercise images and assets
├── android/                   # Android native code (Capacitor)
├── capacitor.config.ts        # Capacitor configuration
├── next.config.ts             # Next.js configuration (static export)
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── postcss.config.mjs         # PostCSS configuration
└── package.json               # Dependencies and scripts
```

## 🔧 Tech Stack

### Frontend

- **Next.js 16.0.10**: React framework with static export
- **React 19.2.1**: UI library
- **React DOM 19.2.1**: React DOM utilities
- **TypeScript 5**: Type safety
- **Tailwind CSS 4**: Utility-first CSS framework
- **PostCSS 4**: CSS transformation

### UI & Icons

- **Hugeicons React 0.3.0**: React icon component library
- **Hugeicons Core Free Icons 3.0.0**: Icon set

### Data & Charts

- **Dexie.js 4.2.1**: Lightweight IndexedDB wrapper
- **Chart.js 4.5.1**: JavaScript charting library
- **React-ChartJS-2 5.3.1**: React wrapper for Chart.js

### Mobile Development

- **Capacitor 8.0.0**: Framework for building cross-platform mobile apps
  - @capacitor/core
  - @capacitor/android
  - @capacitor/cli
  - @capacitor/app
  - @capacitor/keyboard
- **Capacitor Android Edge-to-Edge Support 8.0.0**: Edge-to-edge display for Android
- **capacitor-background-step 0.2.5**: Background step counter plugin

### Development

- **ESLint 9**: Code linting
- **Tailwind CSS PostCSS Plugin**: Enhanced PostCSS support

## 🚀 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Android SDK (for mobile development)

### Setup Steps

1. **Clone the repository**

   ```bash
   cd my-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install Capacitor platforms** (for mobile development)
   ```bash
   npx cap add android
   ```

## 💻 Development

### Start Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Lint Code

```bash
npm run lint
```

### Static Export (PWA/Offline)

```bash
npm run static
```

Creates a static export of the app for deployment without a Node.js server.

## 📱 Building & Deployment

### Web Deployment

1. Build the project: `npm run build`
2. Deploy the `out/` directory to your hosting platform

### Android App Build

1. Build web assets: `npm run build`
2. Sync with Capacitor: `npx cap sync android`
3. Open in Android Studio: `npx cap open android`
4. Build APK/AAB in Android Studio

### Configuration

- **Capacitor Config** (`capacitor.config.ts`):
  - App ID: `com.fitness_osama.app`
  - App Name: `Fitness`
  - Web Directory: `out/`
  - Server: `http://172.24.236.68:3000` (development)
  - Keyboard resizing: Native mode for Android 15+
  - Edge-to-edge display: Black background

## 🧩 Key Components

### Pages

- **Dashboard** (`app/(main)/page.tsx`): Main fitness overview with widgets
- **Diet Tracker** (`app/(main)/diet/page.jsx`): Calorie and meal tracking
- **Workouts** (`app/(main)/train/page.jsx`): Active workout plans and featured workouts
- **Profile** (`app/(main)/profile/page.jsx`): User profile and lifetime statistics
- **Welcome** (`app/welcome/page.jsx`): User onboarding form

### Reusable Components

- **WaterIntakeWidget**: Daily water intake tracking
- **StepCountWidget**: Real-time step counter display
- **CaloriesBurntWidget**: Calorie expenditure tracking
- **SleepHoursWidget**: Sleep duration tracking
- **UserGreetingCard**: Personalized greeting with user info
- **WorkoutCard**: Individual workout display with details
- **WorkoutsCarousel**: Carousel carousel of recommended workouts
- **ProfileInfo**: User profile information display
- **ProfileStats**: Lifetime and current statistics
- **CalorieIntake**: Daily calorie intake visualization
- **MealSpecs**: Meal specifications and macros
- **RoutineWorkout**: Active workout routine tracker
- **FeaturedWorkouts**: Featured/trending workout recommendations
- **CalenderRow**: Date selection and navigation
- **StepsChart**: Graphical visualization of step data
- **NavigationBar**: Bottom navigation between main sections
- **BackButtonHandler**: Android back button management

## 💾 Database Schema

Uses **Dexie.js** for local IndexedDB storage:

```javascript
{
  user: {
    id (primary key),
    name,
    birthday,
    weight,
    height,
    gender,
    joinDate
  },
  dailyStats: {
    id (auto-increment primary key),
    date (indexed),
    steps,
    waterIntake,
    sleepHours,
    caloriesBurnt,
    caloriesConsumed,
    workoutsCompleted
  },
  lifetimeStats: {
    id (primary key),
    totalSteps,
    totalCalories,
    totalWorkouts,
    totalDistanceCovered
  }
}
```

### Database Functions

- `userInit()`: Initialize user profile
- `isUserInitialized()`: Check user setup status
- `getPropertyOfDate()`: Retrieve daily stat by property
- `setPropertyOfDate()`: Update daily stat by property
- `saveTodaysSteps()`: Save daily step count
- `calculateLifetimeStats()`: Compute aggregate statistics

## 📲 Mobile Development

### Android Build Process

1. Web app exports to `out/` directory
2. Capacitor wraps the web app in a native Android shell
3. Uses Android 15+ edge-to-edge display support
4. Keyboard handling optimized for Android 15

### Background Features

- Step counting runs in background via `capacitor-background-step` plugin
- Automatic synchronization of health metrics

### Keyboard Management

- Native keyboard resize to prevent layout issues on Android 15+
- Prevents double resize visual glitches

## 📝 Notes

- The app uses a client-side only architecture with no backend server required
- All data persists locally in the browser via IndexedDB
- Suitable for PWA deployment with offline functionality
- Exercise images stored in `public/excercises/` directory
- Responsive design optimized for mobile screens
- Dark theme prevents battery drain on AMOLED screens

---

**Version**: 0.1.0  
**Author**: Osama  
**License**: Private
