# AI Study Assistant 📚

An AI-powered learning platform that helps students transform their study materials into interactive learning resources. Upload PDF notes, generate AI-powered summaries, create quizzes and flashcards, and track your learning progress — all in one place.

## 🚀 Overview

Studying from lengthy PDF documents can be time-consuming. AI Study Assistant aims to simplify the learning process by using AI to convert static study materials into structured and interactive learning resources.

The platform allows students to upload their notes, generate concise summaries, practice through quizzes, and revise important concepts using flashcards.

## ✨ Features

- **PDF Upload:** Upload and manage study materials in PDF format.
- **AI-Powered Summaries:** Generate concise summaries from uploaded notes.
- **Quiz Generation:** Automatically generate quizzes based on study materials.
- **Flashcard Generation:** Create flashcards for quick revision.
- **Progress Tracking:** Track quiz attempts, scores, and learning performance.
- **User Authentication:** Register and log in to access personal study materials.
- **Notes Management:** View and delete uploaded study materials.

## 🛠️ Tech Stack

| Component | Technology |
|---|---|
| Frontend | React.js, JavaScript |
| Backend | Node.js, Express.js |
| Database | MySQL |
| ORM | Prisma |
| AI Integration | Google Gemini API |
| Authentication | JWT |
| PDF Processing | pdf-parse |
| API Communication | REST API |

## 🏗️ Project Architecture

The application follows a client-server architecture.

- **Frontend:** Provides the user interface for uploading notes, viewing summaries, attempting quizzes, and tracking progress.
- **Backend:** Handles API requests, authentication, PDF processing, and AI integration.
- **Database:** Stores user information, uploaded notes, generated content, and quiz attempts.
- **AI Layer:** Uses the Gemini API to generate learning resources from extracted PDF text.

## ⚙️ Getting Started

### Prerequisites

- Node.js
- MySQL
- npm
- Google Gemini API key

### Installation

**1. Clone the repository**

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd ai-study-assistant
```

**2. Install backend dependencies**

```bash
cd backend
npm install
npm start
```

**3. Configure environment variables**

Create a `.env` file in the backend directory.

```env
DATABASE_URL="your_mysql_database_url"
JWT_SECRET="your_secret_key"
GEMINI_API_KEY="your_gemini_api_key"
```

Use the exact environment variable names expected by your application.

**4. Set up the database**

```bash
npx prisma migrate dev
npx prisma generate
```

**5. Start the backend**

Use the development script configured in `backend/package.json`.

**6. Start the frontend**

Open another terminal:

```bash
npm run dev
