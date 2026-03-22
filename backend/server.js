// ─────────────────────────────────────────────
// MistriJi Backend — server.js
// Stack: Node.js + Express + MongoDB + JWT
// ─────────────────────────────────────────────

const express    = require("express");
const mongoose   = require("mongoose");
const bcrypt     = require("bcryptjs");
const jwt        = require("jsonwebtoken");
const cors       = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));

// ── DB Connect ───────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// ── SCHEMAS ──────────────────────────────────

const userSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  phone:      { type: String, required: true, unique: true },
  password:   { type: String, required: true },
  role:       { type: String, enum: ["customer", "worker"], default: "customer" },
  area:       { type: String, default: "" },
  // Worker-only fields
  trade:      { type: String, default: "" },
  experience: { type: Number, default: 0 },
  rating:     { type: Number, default: 0 },
  totalJobs:  { type: Number, default: 0 },
  isAvailable:{ type: Boolean, default: true },
  isVerified: { type: Boolean, default: false },
  bio:        { type: String, default: "" },
}, { timestamps: true });

const bookingSchema = new mongoose.Schema({
  customer:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  worker:      { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  service:     { type: String, required: true },
  description: { type: String, default: "" },
  date:        { type: String, required: true },
  time:        { type: String, required: true },
  duration:    { type: String, default: "" },
  address: {
    name:     String,
    phone:    String,
    house:    String,
    street:   String,
    area:     String,
    pin:      String,
    landmark: String,
  },
  payment:    { type: String, enum: ["upi", "cash", "card"], default: "cash" },
  status:     { type: String, enum: ["pending","upcoming","ongoing","completed","cancelled"], default: "pending" },
  price:      { type: Number, default: 0 },
  rating:     { type: Number, default: 0 },
  review:     { type: String, default: "" },
}, { timestamps: true });

const User    = mongoose.model("User",    userSchema);
const Booking = mongoose.model("Booking", bookingSchema);

// ── MIDDLEWARE ───────────────────────────────
const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) return res.status(401).json({ message: "User not found" });
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ── AUTH ROUTES ──────────────────────────────

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, phone, password, role, area, trade, experience } = req.body;
    if (!name || !phone || !password) return res.status(400).json({ message: "Name, phone, password required" });

    const exists = await User.findOne({ phone });
    if (exists) return res.status(400).json({ message: "Phone already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user   = await User.create({ name, phone, password: hashed, role: role || "customer", area, trade, experience: +experience || 0 });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user._id, name: user.name, phone: user.phone, role: user.role, area: user.area } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { phone, password, role } = req.body;
    const user = await User.findOne({ phone, role });
    if (!user) return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, name: user.name, phone: user.phone, role: user.role, area: user.area, trade: user.trade } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get current user
app.get("/api/auth/me", auth, (req, res) => {
  res.json({ user: req.user });
});

// ── WORKER ROUTES ─────────────────────────────

// Get all workers (with filters)
app.get("/api/workers", async (req, res) => {
  try {
    const { trade, area, minRating, maxPrice, available } = req.query;
    const filter = { role: "worker" };
    if (trade && trade !== "All") filter.trade = trade;
    if (area  && area  !== "All Areas") filter.area = area;
    if (available === "true") filter.isAvailable = true;

    const workers = await User.find(filter).select("-password").sort({ rating: -1 });
    res.json({ workers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single worker
app.get("/api/workers/:id", async (req, res) => {
  try {
    const worker = await User.findById(req.params.id).select("-password");
    if (!worker || worker.role !== "worker") return res.status(404).json({ message: "Worker not found" });
    res.json({ worker });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Toggle availability (worker only)
app.patch("/api/workers/availability", auth, async (req, res) => {
  try {
    if (req.user.role !== "worker") return res.status(403).json({ message: "Workers only" });
    req.user.isAvailable = !req.user.isAvailable;
    await req.user.save();
    res.json({ isAvailable: req.user.isAvailable });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update worker profile
app.put("/api/workers/profile", auth, async (req, res) => {
  try {
    if (req.user.role !== "worker") return res.status(403).json({ message: "Workers only" });
    const { name, area, bio, experience } = req.body;
    const updated = await User.findByIdAndUpdate(req.user._id, { name, area, bio, experience }, { new: true }).select("-password");
    res.json({ user: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── BOOKING ROUTES ────────────────────────────

// Create booking
app.post("/api/bookings", auth, async (req, res) => {
  try {
    if (req.user.role !== "customer") return res.status(403).json({ message: "Customers only" });
    const { service, description, date, time, duration, address, payment } = req.body;
    if (!service || !date || !time) return res.status(400).json({ message: "Service, date, time required" });

    const booking = await Booking.create({
      customer: req.user._id,
      service, description, date, time, duration, address, payment,
      status: "pending",
    });
    res.status(201).json({ booking, bookingId: `MJ-${booking._id.toString().slice(-6).toUpperCase()}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get customer bookings
app.get("/api/bookings/customer", auth, async (req, res) => {
  try {
    if (req.user.role !== "customer") return res.status(403).json({ message: "Customers only" });
    const bookings = await Booking.find({ customer: req.user._id })
      .populate("worker", "name phone trade")
      .sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get worker bookings / requests
app.get("/api/bookings/worker", auth, async (req, res) => {
  try {
    if (req.user.role !== "worker") return res.status(403).json({ message: "Workers only" });
    const bookings = await Booking.find({ worker: req.user._id })
      .populate("customer", "name phone area")
      .sort({ createdAt: -1 });
    // Also get pending requests (no worker assigned, matching trade)
    const requests = await Booking.find({ worker: null, service: req.user.trade, status: "pending" })
      .populate("customer", "name phone area");
    res.json({ bookings, requests });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Accept booking (worker)
app.patch("/api/bookings/:id/accept", auth, async (req, res) => {
  try {
    if (req.user.role !== "worker") return res.status(403).json({ message: "Workers only" });
    const booking = await Booking.findByIdAndUpdate(req.params.id,
      { worker: req.user._id, status: "upcoming" }, { new: true });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Complete booking (worker)
app.patch("/api/bookings/:id/complete", auth, async (req, res) => {
  try {
    if (req.user.role !== "worker") return res.status(403).json({ message: "Workers only" });
    const booking = await Booking.findByIdAndUpdate(req.params.id,
      { status: "completed" }, { new: true });
    await User.findByIdAndUpdate(req.user._id, { $inc: { totalJobs: 1 } });
    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel booking (customer)
app.patch("/api/bookings/:id/cancel", auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.customer.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not authorized" });
    booking.status = "cancelled";
    await booking.save();
    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Rate booking (customer)
app.patch("/api/bookings/:id/rate", auth, async (req, res) => {
  try {
    const { rating, review } = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, { rating, review }, { new: true });

    // Update worker avg rating
    if (booking.worker) {
      const workerBookings = await Booking.find({ worker: booking.worker, rating: { $gt: 0 } });
      const avg = workerBookings.reduce((s, b) => s + b.rating, 0) / workerBookings.length;
      await User.findByIdAndUpdate(booking.worker, { rating: Math.round(avg * 10) / 10 });
    }
    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── WORKER EARNINGS ───────────────────────────
app.get("/api/workers/earnings", auth, async (req, res) => {
  try {
    if (req.user.role !== "worker") return res.status(403).json({ message: "Workers only" });
    const completed = await Booking.find({ worker: req.user._id, status: "completed" });
    const total     = completed.reduce((s, b) => s + (b.price || 0), 0);

    // This week
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const thisWeek = completed
      .filter(b => new Date(b.createdAt) >= weekStart)
      .reduce((s, b) => s + (b.price || 0), 0);

    res.json({ total, thisWeek, jobCount: completed.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── HEALTH CHECK ──────────────────────────────
app.get("/", (req, res) => res.json({ message: "MistriJi API running 🔧", version: "1.0.0" }));

// ── START ─────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
