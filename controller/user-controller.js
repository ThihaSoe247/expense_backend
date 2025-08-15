const User = require("../model/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const createToken = require("../helpers/create-token");

const UserController = {
  register: async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ error: "Email already exists" });
      }

      let salt = await bcrypt.genSalt();

      let hashedPassword = await bcrypt.hash(password, salt);
      let user = await User.create({
        email,
        name,
        password: hashedPassword,
      });
      let token = createToken(user._id);
      res.cookie("jwt", token, {
        httpOnly: true,
        maxAge: 3 * 24 * 60 * 60 * 1000,
      });
      return res.json({ user, token });
    } catch (e) {
      return res.status(400).json({
        error: e.message,
      });
    }
  },
  login: async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }
    const isCorrect = await bcrypt.compare(password, user.password);
    if (!isCorrect) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = createToken(user._id);

    res.cookie("jwt", token, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    });

    return res.status(200).json({ user, token });
  },
  getAllUsers: async (req, res) => {
    try {
      const users = await User.find().select("-password");
      return res.status(200).json({ users });
    } catch (error) {
      return res.status(500).json({ error: "Failed to fetch users" });
    }
  },
};

module.exports = UserController;
