# KidRove — AI & Robotics Summer Workshop Landing Page

A responsive workshop landing page and Express.js API built for the KidRove internship assignment.

## Project Structure

```
kidrove-workshop/
├── frontend/              # React.js frontend
│   ├── src/
│   │   └── App.jsx        # Main component (all sections)
│   └── package.json
├── backend/               # Express.js backend
│   ├── server.js          # API server
│   ├── .env.example       # Environment variables template
│   └── package.json
└── README.md
```

## Tech Stack

- **Frontend:** React 18, CSS Variables, Google Fonts (Fredoka One + Inter)
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB + Mongoose (optional)

## Quick Start

### Frontend

```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Optionally add MONGODB_URI to .env
node server.js
# Runs on http://localhost:5000
```

## API Reference

### `POST /api/enquiry`

Accepts registration form data and validates required fields.

**Request Body:**
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "9876543210"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Enquiry registered successfully! We'll reach out within 24 hours.",
  "data": { "name": "Aarav Sharma", "email": "aarav@example.com" }
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Validation failed. Please correct the errors below.",
  "errors": { "phone": "Please enter a valid 10-digit Indian mobile number." }
}
```

**Validations:**
- `name` — required, non-empty
- `email` — required, valid email format
- `phone` — required, valid Indian mobile (starts with 6–9, 10 digits)

## Features

- ✅ Hero section with animated floating robot
- ✅ Workshop details grid (age, duration, mode, fee, start date)
- ✅ 6 learning outcomes
- ✅ 4 accordion FAQs
- ✅ Registration form with real-time validation
- ✅ Loading state on form submission
- ✅ Success state after enrollment
- ✅ Fully responsive (mobile-friendly)
- ✅ Express API with field validation
- ✅ Optional MongoDB integration

## Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kidrove
```

---

## Submission Note

**Approach:** I started by studying kidrove.com's brand language — playful, energetic, child-focused — and translated that into a design system using Fredoka One (display) and Inter (body) with an indigo/yellow/sky palette that feels both techy and approachable for kids and parents. The page is structured as a conversion funnel: hero → details → outcomes → FAQ → registration, with each section building trust before the ask.

The React components are kept small and single-purpose (`DetailCard`, `FAQItem`, `RegistrationForm`). The backend validates on both client and server, and the MongoDB integration is opt-in via environment variable so the app runs without a database in development.

**Given more time, I would:** add TypeScript for type safety, migrate styles to Tailwind CSS, add an admin dashboard to view enquiries, integrate Razorpay for actual payment, add email confirmation via Nodemailer, write unit tests for the API, and deploy the frontend to Vercel + backend to Railway with CI/CD via GitHub Actions.
