# Expense Tracker — Frontend

A simple and responsive web interface for tracking daily expenses, built with **React** and **Vite**. This application connects to a Java Spring Boot REST API to add, view, edit, and delete expense records.

---

## Features
- **Add Expenses:** Record new expenses with title, amount, category, payment mode, date, merchant name, location, and description.
- **View All Expenses:** View saved expense records in an organized table layout.
- **Edit & Update:** Modify existing expense entries with pre-filled forms.
- **Delete Expenses:** Remove unwanted or outdated expense records.
- **Smooth Navigation:** Client-side routing powered by React Router.

---

## Tech Stack
- **Framework:** React (with Vite)
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Styling:** CSS

---

## Prerequisites
Before running this project, make sure you have installed:
1. **Node.js** (v18 or higher) and **npm**
2. The **Expense Tracker Backend** running locally on port `9998`

---

## Getting Started

1. **Clone the Repository**
   git clone https://github.com

2. **Navigate to the React App Folder**
   cd YOUR-FRONTEND-REPO-NAME/my-app

3. **Install Dependencies**
   npm install

4. **Verify the Backend API URL**
   Open `src/service.jsx` (or `src/Services.jsx`) and make sure the Axios base URL points to `http://localhost:9998`.

5. **Start the Development Server**
   npm run dev

6. **Open in Your Browser**
   Click or visit the local link shown in your terminal (usually `http://localhost:5173`).
