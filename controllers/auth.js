import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Auth from "../models/auth.js";
import dotenv from "dotenv";
import Register from "../models/Register.js";
dotenv.config();

// ================== Register ==================
export const register = async (req, res) => {
  try {
    const { username,email, password } = req.body;

    // تحقق لو المستخدم موجود
    const existingUser = await Register.findOne({ where: { email } });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    // تشفير الباسورد
    const hashedPassword = await bcrypt.hash(password, 10);

    // إنشاء المستخدم
    const user = await Register.create({ username, email, password: hashedPassword });

    console.log("User registered:", user.email);
    console.log("Hash stored in DB:", hashedPassword);

    return res
      .status(201)
      .json({ message: "User registered successfully", user: { id: user.id, email: user.email } });
  } catch (err) {
    console.error("Register error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ================== Login ==================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Auth.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    // Debug: طباعة الباسورد من request والـ hash من DB
    console.log("Password from request:", password);
    console.log("Password from DB:", user.password);

    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log("Is password valid?", isPasswordValid);

    if (!isPasswordValid)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.status(200).json({ message: "Login successful", token });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export default { register, login };
