import { useEffect } from "react";
import axios from "axios";
import { serverUrl } from "../main";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/messageSlice";

const useGetMessages = () => {
  const dispatch = useDispatch();
  const { userData, selectedUser } = useSelector((state) => state.user);

  useEffect(() => {
    if (!selectedUser || !userData) return;

    const fetchMessages = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/message/get/${selectedUser._id}`, {
          withCredentials: true,
        });
        dispatch(setMessages(res.data || []));
      } catch (err) {
        console.error("fetch messages error:", err);
      }
    };

    fetchMessages();
  }, [selectedUser, userData, dispatch]);
};

export default useGetMessages;
