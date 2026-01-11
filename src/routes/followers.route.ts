import { Router } from "express";
import { protectRoute } from "../middleware/auth.middleware";
import {
  createFollow,
  deleteFollow,
  getFollowings,
} from "../controller/follower.controller";

const router = Router();

router
  .route("/following")
  .post(protectRoute, createFollow)
  .get(protectRoute, getFollowings);

router.route("/following/:id").delete(protectRoute, deleteFollow);

export default router;
