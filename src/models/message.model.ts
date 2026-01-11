import { Model, model, models, Schema } from "mongoose";
import { Message } from "../types/message.type";

const messageSchema = new Schema(
  {
    receiverId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
    },
    image: {
      type: String,
    },
  },
  { timestamps: true, versionKey: false }
);

const Message = models["Message"] || model("Message", messageSchema);

export default Message as Model<Message>;
