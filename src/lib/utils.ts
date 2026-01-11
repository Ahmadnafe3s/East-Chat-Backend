import { compare, genSalt, hash } from "bcryptjs";
import { config } from "dotenv";
import { Response } from "express";
import jwt from "jsonwebtoken";

config();
export const generateToken = (userId: string, res: Response) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: true,
    secure: process.env.NODE_ENV !== "developement",
  });

  return token;
};

export const verifyToken = (token: string) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
  return decoded as { userId: string };
};

export const hashPassword = async (password: string) => {
  const salt = await genSalt(10);
  const hashed = await hash(password, salt);
  return hashed;
};

export const comparePassword = async (password: string, hashed: string) => {
  return await compare(password, hashed);
};
