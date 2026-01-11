import { Router } from "express";
import { protectRoute } from "../middleware/auth.middleware";
import {
  getMessages,
  getUsersToFollow,
  sendMessage,
} from "../controller/messeges.controller";
import { upload } from "../middleware/multer.middleware";

const router = Router();

router.get("/users", protectRoute, getUsersToFollow);
router.get("/:id", protectRoute, getMessages);
router.post("/send/:id", protectRoute, upload.single("image"), sendMessage);

export default router;
