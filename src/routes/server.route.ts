import { Router } from "express";
import authRoutes from "./auth.route";
import messageRoutes from "./messages.route";
import followingRoutes from "./followers.route";

const router = Router();

router.use("/auth", authRoutes);
router.use("/message", messageRoutes);
router.use(followingRoutes);

export default router;
