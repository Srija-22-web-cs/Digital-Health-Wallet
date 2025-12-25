🏥 Digital Health Wallet

Author: Srija Lukka

📋 Project Overview

The Digital Health Wallet is a full-stack web application designed to make personal health records accessible anywhere, anytime. It allows users to store medical reports, track vital signs (like heart rate) over time through interactive visualizations, and securely share specific records with doctors or family members.

This project was built to address the need for a centralized, secure, and shareable health data repository.

✨ Key Features

1. User Management

Secure Authentication: User registration and login using JWT (JSON Web Tokens) and Bcrypt password hashing.

Role-Based Access: Distinction between Report Owners and Viewers.

2. Health Dashboard

Vitals Tracking: Visual line charts (powered by Recharts) showing health trends (e.g., Heart Rate BPM) over time based on uploaded reports.

Report History: A clean list view of all medical records sorted by date.

3. File Management

Medical Uploads: Users can upload PDF or Image files for Blood Tests, X-Rays, Prescriptions, etc.

Secure Storage: Files are stored securely on the server and served via protected streams (not public URLs).

Downloads: Owners and granted viewers can securely download files.

4. Collaboration (Sharing)

Access Control: Users can grant "View" access to specific reports to other registered users (e.g., a Doctor).

Shared Dashboard: A dedicated "Shared With Me" section for doctors/family to view reports shared by others.

🛠️ Technology Stack

Frontend: React.js (Vite), Axios, Recharts, Lucide React (Icons), React Router.

Backend: Node.js, Express.js.

Database: SQLite (Lightweight, Relational) with Sequelize ORM.

Security: JWT, Bcrypt, Multer (File Handling), CORS.

⚙️ Installation & Run Instructions

Follow these steps to set up the project locally.

Prerequisites

Node.js (v14 or higher) installed on your machine.

Step 1: Backend Setup

Open a terminal and navigate to the server folder:

cd server



Install dependencies:

npm install



Start the server:

npm run dev



The server will run on http://localhost:8080 and automatically create the SQLite database.

Step 2: Frontend Setup

Open a new terminal window and navigate to the client folder:

cd client



Install dependencies:

npm install



Start the React application:

npm run dev



The app will usually run on http://localhost:5173.

📖 Usage Guide

Register: Open the app and create a new account (e.g., Patient).

Upload: Go to the Dashboard, select a file (Image/PDF), enter a Heart Rate (optional), and click Upload.

Visualize: Observe the Vitals Chart updating automatically with your data.

Share:

Create a second account (e.g., Doctor) in an Incognito window.

From the Patient account, click Share on a report and enter the Doctor's email.

Log in as the Doctor to see the report in the "Shared With Me" section.

📡 API Endpoints

Authentication

POST /api/auth/register - Register a new user

POST /api/auth/login - Login and receive JWT

Reports

GET /api/reports - Get all reports for logged-in user

POST /api/reports - Upload a new medical report

GET /api/reports/:id/download - Securely download a report file

Sharing

POST /api/reports/share - Grant access to another user

GET /api/reports/shared-with-me - Get reports shared by others

📂 Project Structure

health-wallet/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Charts and UI elements
│   │   ├── pages/          # Login, Register, Dashboard
│   │   └── App.jsx         # Routing Logic
├── server/                 # Node.js Backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Logic for Auth and Reports
│   ├── models/             # Sequelize Schemas (User, Report, AccessGrant)
│   ├── routes/             # API Endpoints
│   ├── uploads/            # Secure file storage
│   └── index.js            # Server entry point