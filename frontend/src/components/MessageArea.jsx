import React, { useRef, useState, useEffect } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import dp from "../assets/dp.webp";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import { RiEmojiStickerLine } from "react-icons/ri";
import { FaImages } from "react-icons/fa";
import { RiSendPlane2Fill } from "react-icons/ri";
import EmojiPicker from "emoji-picker-react";
import axios from "axios";
import SenderMessaage from "./SenderMessaage";
import ReceiverMessage from "./ReceiverMessage";
import { serverUrl } from "../main";
import { setMessages, addMessage } from "../redux/messageSlice";

function MessageArea() {
  const { selectedUser, userData, socket } = useSelector((state) => state.user);

  const { messages } = useSelector((state) => state.message);
  const dispatch = useDispatch();

  const [showPicker, setShowPicker] = useState(false);
  const [input, setInput] = useState("");
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);

  const image = useRef();

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    // if (!input && !backendImage) return;
    if (input.length == 0 && backendImage == null) return;
    try {
      const formData = new FormData();
      formData.append("message", input);
      if (backendImage) formData.append("image", backendImage);

      const res = await axios.post(
        `${serverUrl}/api/message/send/${selectedUser._id}`,
        formData,
        { withCredentials: true }
      );

      dispatch(addMessage(res.data));
      setInput("");
      setFrontendImage(null);
      setBackendImage(null);
    } catch (err) {
      console.error("send message error:", err);
    }
  };

  const onEmojiClick = (emojiData) => {
    setInput((prev) => prev + emojiData.emoji);
    setShowPicker(false);
  };

  useEffect(() => {
    if (!socket) return;

    socket.on("newMessage", (mess) => {
      dispatch(addMessage(mess));
    });

    return () => socket.off("newMessage");
  }, [socket]);

  return (
    <div
      className={`w-full h-full bg-slate-200 border-l-2 border-gray-300 ${
        selectedUser ? "flex" : "hidden"
      } lg:flex lg:w-[70%] relative`}
    >
      {selectedUser && (
        <div className="w-full h-[100vh] flex flex-col">
          <div className="w-full h-[100px] bg-[#1797c2] rounded-b-[30px] shadow-lg flex items-center gap-[20px] px-[20px]">
            <div
              className="cursor-pointer"
              onClick={() => dispatch(setSelectedUser(null))}
            >
              <IoIosArrowRoundBack className="w-[40px] h-[40px] text-white" />
            </div>

            <div className="w-[50px] h-[50px] rounded-full overflow-hidden bg-white shadow-lg">
              <img
                src={selectedUser?.image || dp}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <h1 className="text-white font-semibold text-[20px]">
              {selectedUser?.name}
            </h1>
          </div>

          <div className="w-full h-[70%] flex flex-col py-[30px] px-[20px] overflow-auto gap-[20px] ">
            {showPicker && (
              <div className="absolute bottom-[120px] left-[20px]">
                <EmojiPicker
                  width={250}
                  height={350}
                  onEmojiClick={onEmojiClick}
                />
              </div>
            )}

            {messages &&
              messages.map((mess) =>
                String(mess.sender) === String(userData._id) ? (
                  <SenderMessaage
                    key={mess._id}
                    image={mess.image}
                    message={mess.message}
                  />
                ) : (
                  <ReceiverMessage
                    key={mess._id}
                    image={mess.image}
                    message={mess.message}
                  />
                )
              )}
          </div>
        </div>
      )}

      {!selectedUser && (
        <div className="w-full h-full flex flex-col justify-center items-center">
          <h1 className="text-gray-700 font-bold text-[50px]">
            Welcome to Chatify
          </h1>
          <span className="text-gray-700 font-semibold text-[30px]">
            Chat Friendly!
          </span>
        </div>
      )}

      {selectedUser && (
        <div className="w-full lg:w-[70%] h-[100px] fixed bottom-[20px] flex items-center justify-center">
          {frontendImage && (
            <img
              src={frontendImage}
              alt=""
              className="w-[80px] absolute bottom-[100px] right-[20%] rounded-lg shadow-lg"
            />
          )}

          <form
            className="w-[95%] lg:w-[70%] h-[60px] bg-[#1797c2] shadow-lg rounded-full flex items-center gap-[20px] px-[20px]"
            onSubmit={handleSendMessage}
          >
            <div onClick={() => setShowPicker((p) => !p)}>
              <RiEmojiStickerLine className="w-[25px] h-[25px] text-white cursor-pointer" />
            </div>

            <input
              type="file"
              accept="image/*"
              ref={image}
              hidden
              onChange={handleImageChange}
            />

            <input
              type="text"
              placeholder="Message"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full h-full px-[10px] outline-none text-[19px] text-white bg-transparent placeholder-white"
            />

            <div onClick={() => image.current.click()}>
              <FaImages className="w-[25px] h-[25px] text-white cursor-pointer" />
            </div>

            {(input.length > 0 || backendImage != null) ? (
  <button type="submit">
    <RiSendPlane2Fill className="w-[25px] h-[25px] text-white cursor-pointer" />
  </button>
) : null}

          </form>
        </div>
      )}
    </div>
  );
}

export default MessageArea;

