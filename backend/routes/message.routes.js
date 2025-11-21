import express from "express";
import isAuth from "../middleware/isAuth.js";
import upload from "../middleware/multer.js";
import { getMessages, sendMessage } from "../controllers/message.controllers.js";

const router = express.Router();

router.post("/send/:receiver", isAuth, upload.single("image"), sendMessage);
router.get("/get/:receiver", isAuth, getMessages);

export default router;
