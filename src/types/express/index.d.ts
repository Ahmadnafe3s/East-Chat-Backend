import { Request } from "express";

declare module "express-serve-static-core" {
  interface Request {
    user?: {
      _id: string;
      fullname: string;
      email: string;
      profilePic?: string;
      createdAt: Date;
      updatedAt: Date;
    };
  }
}
