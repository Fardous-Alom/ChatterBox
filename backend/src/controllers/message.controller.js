import  User from "../models/user.model.js";
import  Message from "../models/message.model.js";

export const getUserForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");
    res.status(200).json({ users: filteredUsers });

  } catch (error) {
    console.error("Error in getUserForSidebar:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: myId, recipientId: userToChatId },
        { senderId: userToChatId, recipientId: myId }
      ]
    }).populate("senderId", "name").populate("recipientId", "name");
    res.status(200).json({ messages });

  } catch (error) {
    console.error("Error in getMessages:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const sendMessages = async (req, res) => {
  try {
    const {text, image } = req.body;
    const {id: receiverId} = req.params;
    const senderId = req.user._id;

   let imageUrl;
   if (image) {
     const uploadResponse = await cloudinary.uploader.upload(image);
     imageUrl = uploadResponse.secure_url;
   }

   const newMessage = await Message.create({
     senderId,
     recipientId,
     text,
     image: imageUrl
   });

   await newMessage.save();

  //  implement socket.io emission
  
    res.status(201).json({ message: newMessage });
  } catch (error) {
    console.error("Error in sendMessages:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
