import { follower } from "../models/followers";
import { Request, Response } from "express";

export const createFollow = async (req: Request, res: Response) => {
  try {
    const myId = req.user?._id;
    const { followingId } = req.body;

    if (myId?.toString() === followingId) {
      res.status(400).json({ message: "You cannot follow yourself" });
      return;
    }

    const existingFollow = await follower.findOne({
      $or: [{ followerId: myId, followingId }, { followerId: followingId }],
    });

    if (existingFollow) {
      res.status(400).json({ message: "You are already following this user" });
      return;
    }

    const newFollow = new follower({
      followerId: myId, // 👈 You're the follower
      followingId, // 👈 They're being followed
    });

    await newFollow.save();

    const data = await newFollow.populate(
      "followingId",
      "_id profilePic fullname"
    );

    res.status(200).json({ message: "User followed successfully", data });
  } catch (error: any) {
    console.log("Follow error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

export const deleteFollow = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await follower
      .findOneAndDelete({ _id: id })
      .populate("followingId", "_id profilePic fullname");
    res.status(200).json({ message: "User unfollowed successfully", data });
  } catch (error: any) {
    console.log("Unfollow error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

export const getFollowings = async (req: Request, res: Response) => {
  try {
    const myId = req.user?._id;

    // Users you follow
    const followings = await follower
      .find({ followerId: myId })
      .populate("followingId", "_id profilePic fullname");

    // Users who follow you
    const followers = await follower
      .find({ followingId: myId })
      .populate("followerId", "_id profilePic fullname");

    const formattedFollowing = followings.map((item) => ({
      _id: item._id,
      userToChatID: item.followingId._id,
      fullname: item.followingId.fullname,
      profilePic: item.followingId.profilePic,
    }));

    const formattedFollowers = followers.map((item) => ({
      _id: item._id,
      userToChatID: item.followerId._id,
      fullname: item.followerId.fullname,
      profilePic: item.followerId.profilePic,
    }));

    const friends = [...formattedFollowing, ...formattedFollowers];

    res.status(200).json(friends);
  } catch (error: any) {
    console.log("Get followings error:", error.message);
    res.status(400).json({ message: error.message });
  }
};
