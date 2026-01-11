import { Router } from "express";
import {
  checkAuth,
  logout,
  signin,
  signup,
  updateProfile,
} from "../controller/auth.controller";
import { protectRoute } from "../middleware/auth.middleware";
import { upload } from "../middleware/multer.middleware";

const router = Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.post("/logout", logout);

router.put(
  "/update-profile",
  protectRoute,
  upload.single("profilePic"),
  updateProfile
);

router.get("/check", protectRoute, checkAuth);

export default router;
