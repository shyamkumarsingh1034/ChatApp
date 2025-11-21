import User from "./../models/user.model.js";
import uploadOnCloudinary from "../config/cloudinary.js";

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.log("CURRENT USER ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const editProfile = async (req, res) => {
  try {
    const { name } = req.body;
    let imageUrl;

    if (req.file) {
      const uploadResult = await uploadOnCloudinary(req.file.path);
      imageUrl = uploadResult?.secure_url;
    }

    const updateData = {};

    if (name) updateData.name = name;
    if (imageUrl) updateData.image = imageUrl;

    const updatedUser = await User.findByIdAndUpdate(req.userId, updateData, {
      new: true,
    }).select("-password");

    return res.status(200).json(updatedUser);
  } catch (error) {
    console.log("PROFILE UPDATE ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const getOtherUsers = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.userId } }).select(
      "-password"
    );
    return res.status(200).json(users);
  } catch (error) {
    console.log("GET OTHER USERS ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const search = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({ message: "Search query required" });
    }

    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { userName: { $regex: query, $options: "i" } },
      ],
    }).select("-password");

    return res.status(200).json(users);
  } catch (error) {
    console.log("SEARCH ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};
