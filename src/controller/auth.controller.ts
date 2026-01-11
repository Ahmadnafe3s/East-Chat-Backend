import { Request, Response } from "express";
import { comparePassword, generateToken, hashPassword } from "../lib/utils";
import User from "../models/user.model";
import { utapi } from "../lib/uploadthing";

export const signup = async (req: Request, res: Response) => {
  const { fullname, email, password } = req.body;
  try {
    const isUser = await User.findOne({ email });

    if (isUser) {
      res.status(401).json({ message: "User already exists" });
      return;
    }

    const passwordHash = await hashPassword(password);
    const newUser = new User({ fullname, email, password: passwordHash });

    if (newUser) {
      generateToken(newUser._id.toString(), res);
      await newUser.save();
      res.status(201).json({
        _id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
        profilePic: newUser.profilePic,
        createdAt: newUser.createdAt,
        updatedAt: newUser.updatedAt,
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error: any) {
    console.log("Signup error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

export const signin = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      res.status(401).json({ message: "User not found" });
      return;
    }
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    generateToken(user._id.toString(), res);
    res.json({
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      profilePic: user.profilePic,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  } catch (error: any) {
    console.log("Signin error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

export const logout = (req: Request, res: Response) => {
  try {
    res.cookie("jwt", "", { maxAge: 0, httpOnly: true });
    res.status(200).json({ message: "Logout successful" });
  } catch (error: any) {
    console.log("Logout error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      res.status(400).json({ message: "No image file provided" });
      return;
    }

    const files = new File([req.file?.buffer!], req.file?.originalname!, {
      type: req.file?.mimetype!,
    });

    const { data, error } = await utapi.uploadFiles(files);

    if (error) {
      res.status(400).json({ message: error.message });
      return;
    }

    const updatedUser = await User.findOneAndUpdate(
      { _id: req.user?._id },
      { profilePic: data?.ufsUrl },
      { new: true }
    ).select("-password");

    res.json(updatedUser);
  } catch (error: any) {
    console.log("Update profile error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

export const checkAuth = async (req: Request, res: Response) => {
  try {
    res.status(200).json(req.user);
  } catch (error: any) {
    console.log("Check auth error:", error.message);
    res.status(400).json({ message: error.message });
  }
};
