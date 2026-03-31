require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const patientRoutes = require("./routes/patients");
const appointmentRoutes = require("./routes/appointments");
const registerRoutes = require("./routes/register");
const userRoutes = require("./routes/users");
const catalogueRoutes = require("./routes/catalogue");
const financialRoutes = require("./routes/financial");
const payrollRoutes = require("./routes/payroll");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ---------------- API ROUTES ----------------
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/register", registerRoutes);
app.use("/api/users", userRoutes);
app.use("/api/catalogue", catalogueRoutes);
app.use("/api/financial", financialRoutes);
app.use("/api/payroll", payrollRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// ----------------------------------------------------
// Serve frontend (Vite build)
// ----------------------------------------------------
const frontendPath = path.join(__dirname, "../dist");

app.use(express.static(frontendPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// ---------------- SERVER START ----------------
app.listen(PORT, () => {
  console.log(`Dunwell Clinic API running on port ${PORT}`);
});
