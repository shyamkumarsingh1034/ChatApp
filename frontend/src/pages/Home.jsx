import React from "react";
import SideBar from "../components/SideBar";
import MessageArea from "../components/MessageArea";
import { useSelector } from "react-redux";
import useGetMessages from "../customHooks/useGetMessages";

function Home() {
  const { selectedUser } = useSelector((state) => state.user);
  useGetMessages(); // loads messages for selectedUser automatically

  return (
    <div className="w-full h-[100vh] flex overflow-hidden">
      <SideBar />
      <MessageArea />
    </div>
  );
}

export default Home;
