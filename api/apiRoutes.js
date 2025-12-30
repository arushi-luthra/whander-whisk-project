const express = require('express');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcrypt');

const router = express.Router();
const USERS_FILE = path.join(__dirname, '../models/users.json');

// Read users from JSON file
const readUsers = () => {
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8')) || [];
  } catch (err) {
    return [];
  }
};

// Write users to JSON file
const writeUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

// Login Route
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const users = readUsers();
  const user = users.find(u => u.username === username);

  if (user && (await bcrypt.compare(password, user.password))) {
    req.session.user = username;
    return res.status(200).json({ message: "Login successful", redirect: "/dashboard" });
  } else {
    return res.status(401).json({ message: "Invalid credentials", redirect: "/register" });
  }
});

// Register Route
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  let users = readUsers();

  if (users.some(u => u.username === username)) {
    return res.status(400).json({ message: "Username already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({ username, password: hashedPassword });

  writeUsers(users);
  res.status(201).json({ message: "Registration successful", redirect: "/login" });
});

// Logout Route
router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ message: "Logout failed" });
    res.status(200).json({ message: "Logged out successfully", redirect: "/" });
  });
});

router.get('/book-room', (req, res, next) => {
  // Simulating a booking error
  const error = new Error("Room not available");
  error.type = "ROOM_NOT_AVAILABLE";
  error.status = 400;
  next(error); // Pass the error to the error handler
});

// Example route that throws a 404 error
router.get('/user/:id', (req, res, next) => {
  // Simulating a user not found error
  const error = new Error("User not found");
  error.type = "NOT_FOUND";
  error.status = 404;
  next(error);
});


module.exports = router;
