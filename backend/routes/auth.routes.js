import express from "express";
import bcrypt from "bcryptjs";
import UserModel from "../models/User.model.js";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());

const JWT_SECRET = process.env.JWT_SECRET;

const verifyToken = (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    console.error("Token verification error:", error.message);
    return res.status(403).json({ message: "Invalid or expired token." });
  }
};

app.post("/signup", async (req, res) => {
  const { formData } = req.body;
  const existingUser = await UserModel.findOne({ email: formData.email });
  if (existingUser) {
    return res.json({ message: "User Already Exists" }).status(400);
  }
  try {
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (formData.password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }
    if (!formData.email.includes("@")) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    if (!formData.phone.match(/^\d{10}$/)) {
      return res
        .status(400)
        .json({ message: "Phone number must be 10 digits" });
    }
    const encryptedPassword = bcrypt.hashSync(formData.password);
    const newUser = new UserModel({
      name: formData.name,
      email: formData.email.toLowerCase(),
      phone: formData.phone,
      profileImage:
        formData.profileImage ||
        "https://www.gravatar.com/avatar/00000000000000000000000000000000",
      password: encryptedPassword,
    });
    await newUser.save();
    return res.status(200).json({ message: "User Created Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

app.post("/login", async (req, res) => {
  const { formData } = req.body;
  try {
    if (
      formData.email === process.env.ADMIN_EMAIL &&
      formData.password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(
        {
          id: process.env.ADMIN_ID,
          email: formData.email,
          name: "Admin",
          role: "admin",
        },
        JWT_SECRET,
        { expiresIn: "1d" }
      );
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 1000,
      });
      return res.json({
        message: "Login successful",
        user: {
          id: process.env.ADMIN_ID,
          email: formData.email,
          name: "Admin",
          role: "admin",
        },
      });
    }
    const existingUser = await UserModel.findOne({ email: formData.email });
    if (!existingUser) {
      return res.status(404).json({ message: "User Not Found" });
    }
    if (existingUser.isBlocked) {
      return res.status(403).json({ message: "User is blocked" });
    }
    const isPasswordValid = bcrypt.compareSync(
      formData.password,
      existingUser.password
    );
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
    const payload = {
      id: existingUser._id,
      email: existingUser.email,
      name: existingUser.name,
      role: "user",
    };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 1000,
    });

    return res.json({
      message: "Login successful",
      user: {
        id: existingUser._id,
        email: existingUser.email,
        name: existingUser.name,
      },
    });
  } catch (error) {
    console.log(error);
    return res.json({ message: "Something went wrong" }).status(500);
  }
});

app.get("/verify", verifyToken, async (req, res) => {
  try {
    if (req.userId === process.env.ADMIN_ID) {
      return res.json({
        message: "User is admin",
        user: {
          id: process.env.ADMIN_ID,
          email: process.env.ADMIN_EMAIL,
          name: "Admin",
          profileImage:
            "https://cdn-icons-png.flaticon.com/512/9703/9703596.png",
          role: "admin",
        },
      });
    }
    const user = await UserModel.findById(req.userId, "-password");
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    res.status(200).json({ user });
  } catch (error) {
    console.error("Error verifying user:", error.message);
    res.status(500).json({ message: "Internal server error." });
  }
});

app.get("/logout", verifyToken, (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Error during logout:", error.message);
    return res.status(500).json({ message: "Internal server error." });
  }
});

export default app;
