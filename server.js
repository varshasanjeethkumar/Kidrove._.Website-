/**
 * KidRove Workshop — Express.js Backend
 * POST /api/enquiry — Accept and validate registration form data
 *
 * Usage:
 *   npm install express cors mongoose dotenv
 *   node server.js
 *
 * Set MONGODB_URI in .env for MongoDB integration (optional).
 * Without it, the server runs in memory-only mode.
 */

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: ["http://localhost:3000", "https://your-frontend.vercel.app"] }));
app.use(express.json());

// ─── Optional: MongoDB / Mongoose ────────────────────────────────────────────
let Enquiry = null;

if (process.env.MONGODB_URI) {
  const mongoose = require("mongoose");

  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB error:", err.message));

  const enquirySchema = new mongoose.Schema(
    {
      name:  { type: String, required: true, trim: true },
      email: { type: String, required: true, trim: true, lowercase: true },
      phone: { type: String, required: true, trim: true },
      workshopId: { type: String, default: "ai-robotics-summer-2026" },
    },
    { timestamps: true }
  );

  Enquiry = mongoose.model("Enquiry", enquirySchema);
} else {
  console.log("ℹ️  No MONGODB_URI found — running in memory-only mode.");
}

// ─── Validation helpers ───────────────────────────────────────────────────────
const EMAIL_RE = /^\S+@\S+\.\S+$/;
const PHONE_RE = /^[6-9]\d{9}$/;

function validateEnquiry({ name, email, phone }) {
  const errors = {};

  if (!name || !name.trim())
    errors.name = "Name is required.";

  if (!email || !email.trim())
    errors.email = "Email is required.";
  else if (!EMAIL_RE.test(email.trim()))
    errors.email = "Please enter a valid email address.";

  if (!phone || !phone.trim())
    errors.phone = "Phone number is required.";
  else if (!PHONE_RE.test(phone.trim()))
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";

  return errors;
}

// ─── Routes ───────────────────────────────────────────────────────────────────

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "KidRove Workshop API is running 🚀" });
});

/**
 * POST /api/enquiry
 * Body: { name: string, email: string, phone: string }
 * Returns: { success: true, message: string, data: {...} }
 */
app.post("/api/enquiry", async (req, res) => {
  const { name, email, phone } = req.body;

  // 1. Validate
  const errors = validateEnquiry({ name, email, phone });
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed. Please correct the errors below.",
      errors,
    });
  }

  // 2. Persist (if MongoDB is configured)
  const payload = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    workshopId: "ai-robotics-summer-2026",
  };

  if (Enquiry) {
    try {
      const doc = await Enquiry.create(payload);
      return res.status(201).json({
        success: true,
        message: "Enquiry registered successfully! We'll reach out within 24 hours.",
        data: { id: doc._id, name: doc.name, email: doc.email },
      });
    } catch (err) {
      console.error("DB save error:", err.message);
      return res.status(500).json({
        success: false,
        message: "Server error. Please try again in a moment.",
      });
    }
  }

  // Memory-only mode
  console.log("📥 New enquiry (in-memory):", payload);
  return res.status(201).json({
    success: true,
    message: "Enquiry registered successfully! We'll reach out within 24 hours.",
    data: { name: payload.name, email: payload.email },
  });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
