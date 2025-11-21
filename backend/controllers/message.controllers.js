import uploadOnCloudinary from "../config/cloudinary.js";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const sendMessage = async (req, res) => {
  try {
    const sender = req.userId;
    const { receiver } = req.params;
    const { message } = req.body;

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    let imageUrl = "";

    // If file is coming, upload to cloudinary
    if (req.file) {
      const uploaded = await uploadOnCloudinary(req.file.path);
      imageUrl = uploaded.secure_url;
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    });

    const newMessage = await Message.create({
      sender,
      receiver,
      message,
      image: imageUrl,
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [sender, receiver],
        messages: [newMessage._id],
      });
    } else {
      conversation.messages.push(newMessage._id);
      await conversation.save();
    }

    const receiverSocketId = getReceiverSocketId(receiver)
if(receiverSocketId){
  io.to(receiverSocketId).emit("newMessage",newMessage)
}




    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: `Send message error: ${error}` });
  }
};

export const getMessages = async (req, res) => {
  try {
    const sender = req.userId;
    const { receiver } = req.params;

    const conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    }).populate("messages");

    if (!conversation) {
      return res.status(400).json({ message: "Conversation not found" });
    }

    res.status(200).json(conversation.messages);
  } catch (error) {
    res.status(500).json({ message: `Get messages error: ${error}` });
  }
};
