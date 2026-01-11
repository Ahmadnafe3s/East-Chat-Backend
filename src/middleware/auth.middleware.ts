import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../lib/utils";
import User from "../models/user.model";

export const protectRoute = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies?.jwt;
    if (token) {
      const decoded = verifyToken(token!);
      if (decoded) {
        const USER = await User.findById(decoded.userId).select("-password");
        req.user = {
          _id: USER._id,
          fullname: USER.fullname,
          email: USER.email,
          profilePic: USER.profilePic,
          createdAt: USER.createdAt,
          updatedAt: USER.updatedAt,
        };
        next();
      }
    } else {
      res.status(401).json({ message: "Unauthorized : Token not provided" });
    }
  } catch (error: any) {
    console.log("Protect route error:", error.message);
    res.status(400).json({ message: error.message });
  }
};
