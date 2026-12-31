
const express = require("express");
const jwt = require("jsonwebtoken");
const Job = require("../models/Job");

const router = express.Router();

// Verify logged-in user
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access denied. Please login." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// Add a new job
router.post("/", verifyToken, async (req, res) => {
  try {
    const { company, jobTitle, location, salary, status, applicationDate } = req.body;

    if (!company?.trim() || !jobTitle?.trim()) {
      return res.status(400).json({
        message: "Company and job title are required",
      });
    }

    const job = await Job.create({
      user: req.userId,
      company: company.trim(),
      jobTitle: jobTitle.trim(),
      location,
      salary,
      status,
      applicationDate,
    });

    res.status(201).json({
      message: "Job application saved successfully",
      job,
    });
  } catch (error) {
    console.error("Add job error:", error);
    res.status(500).json({ message: "Unable to save job application" });
  }
});


router.get("/", verifyToken, async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.userId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      message: "Jobs fetched successfully",
      jobs,
    });
  } catch (error) {
    console.error("Get jobs error:", error);
    res.status(500).json({ message: "Unable to fetch jobs" });
  }
});


module.exports = router;
