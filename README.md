# 🧭 Career Compass AI



> **AI-powered career planning platform** that helps professionals create and execute personalized 12-month career development roadmaps with intelligent guidance and progress tracking.

---


## 🎯 About

Career Compass AI is a full-stack web application designed to help professionals navigate their career transitions. Users complete an onboarding process, receive an AI-generated 12-month plan tailored to their goals, and track progress through monthly themes and actionable tasks. The platform features an AI assistant named "hari" who provides contextual guidance based on the user's current progress and selected month.

### Key Highlights

- ✨ **AI-Powered Planning**: Uses Google Gemini AI to generate personalized career roadmaps
- 🔐 **Secure Authentication**: Clerk-based user authentication with keyless development mode
- 💾 **Persistent Storage**: MongoDB Atlas integration for saving user journeys
- 📊 **Progress Tracking**: Visual progress indicators for tasks, months, and overall journey
- 💬 **AI Assistant**: Contextual chat support with hari, your career assistant
- 🎨 **Modern UI**: Clean, responsive design built with Next.js and Tailwind CSS

---

## ✨ Features

### 🚀 Onboarding & Plan Generation

- **User Profile Collection**
  - Current role and experience level
  - Desired role/target position
  - Weekly time availability
  - Personal constraints and challenges

- **AI Plan Generation**
  - 12-month structured roadmap
  - Monthly themes with clear focus areas
  - 4 tasks per month (learning, practice, networking, reflection)
  - Personalized based on user profile and constraints

### 📈 Progress Tracking

- **Task Status Management**
  - Three-state lifecycle: `not_started` → `in_progress` → `complete`
  - Weighted progress calculation (in-progress = 50%, complete = 100%)
  - Visual progress bars for each month

- **Monthly Overview**
  - Month selection and navigation
  - Theme summaries and descriptions
  - Task categorization (learning, practice, networking, reflection)
  - "Start this month" action for quick initiation

- **Overall Progress**
  - Aggregate progress across all 12 months
  - Real-time updates as tasks are completed

### 🤖 AI Career Assistant (Hari)

- **Contextual Responses**
  - Understands user profile and current plan
  - References selected month and task progress
  - Provides actionable, encouraging advice

- **Conversation History**
  - Maintains chat context across sessions
  - Persists messages in MongoDB
  - Auto-scrolling for new messages

### 🔐 User Authentication & Persistence

- **Clerk Integration**
  - Secure sign-in/sign-up flows
  - Custom-styled authentication pages
  - User session management

- **Data Persistence**
  - Complete app state saved to MongoDB
  - Automatic sync on state changes
  - State restoration on login

---

## 🛠 Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.1.6 | React framework with App Router |
| **React** | 19.2.3 | UI library |
| **TypeScript** | 5.x | Type-safe JavaScript |
| **Tailwind CSS** | 4.x | Utility-first CSS framework |
| **Lucide React** | Latest | Icon library |

### Backend & Services

| Technology | Version | Purpose |
|------------|---------|---------|
| **Clerk** | 6.37.4 | Authentication & user management |
| **Google Gemini AI** | 1.41.0 | AI plan generation & chat responses |
| **MongoDB** | 7.1.0 | Database for user state persistence |
| **Next.js API Routes** | Built-in | Server-side API endpoints |

### Development Tools

- **ESLint** - Code linting
- **TypeScript** - Type checking
- **Tailwind CSS PostCSS** - CSS processing
- **shadcn/ui** - UI component library

---

## 🏗 Architecture

### Application Flow

```
User → Clerk Auth → Onboarding → AI Plan Generation → Progress Tracking → AI Chat
  ↓                    ↓              ↓                      ↓                ↓
MongoDB ← State Sync ← State Sync ← State Sync ← State Sync ← State Sync
```





