import { Request, Response } from "express";
import User from "../models/user.model";
import Message from "../models/message.model";
import { utapi } from "../lib/uploadthing";
import { io, isRecieverOnline } from "../lib/socket";

export const getUsersToFollow = async (req: Request, res: Response) => {
  try {
    const loggedUserId = req.user?._id;

    const { search } = req.query;

    const pipeline = [];

    if (search) {
      pipeline.push({
        $match: {
          _id: { $ne: loggedUserId },
          $or: [
            { fullname: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
          ],
        },
      });
    }

    pipeline.push({
      $project: {
        _id: 1,
        fullname: 1,
        email: 1,
        profilePic: 1,
      },
    });

    const users = await User.aggregate(pipeline);

    res.json(users);
  } catch (error: any) {
    console.log("Get users error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user?._id;

    const messeges = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    });

    res.json(messeges);
  } catch (error: any) {
    console.log("Get message error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { text } = req.body;
    const { id: receiverId } = req.params;
    const myId = req.user?._id;

    let imageUrl = "";

    if (req.file) {
      const files = new File([req.file?.buffer!], req.file?.originalname!, {
        type: req.file?.mimetype!,
      });

      const { data, error } = await utapi.uploadFiles(files);

      if (error) {
        res.status(400).json({ message: error.message });
        return;
      }

      imageUrl = data?.ufsUrl as string;
    }

    const newMessage = await Message.create({
      senderId: myId,
      receiverId,
      text,
      image: imageUrl,
    });

    const receiverSocketId = isRecieverOnline(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("getMessage", newMessage); // ✅ Correct
    }

    res.status(201).json(newMessage);
  } catch (error: any) {
    console.log("Send message error:", error.message);
    res.status(500).json({ message: error.message });
  }
};
