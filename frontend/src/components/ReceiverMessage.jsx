






import React, { useEffect, useRef } from "react";
import dp from "../assets/dp.webp";
import { useSelector } from "react-redux";


function ReceiverMessage({ image, message }) {
  const scroll = useRef();
  let {selectedUser} = useSelector(state=>state.user)

  useEffect(() => {
    scroll?.current.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  const handleImageScroll = () => {
    scroll?.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex items-start gap-[10px]">

<div
          className="w-[40px] h-[40px] overflow-hidden rounded-full flex justify-center items-center shadow-gray-500 bg-white shadow-lg cursor-pointer"
         
        >
          <img
            src={selectedUser?.image || dp}
            alt="profile"
            className="w-full h-full object-cover"
          />
        </div>


    <div ref={scroll} className="w-fit max-w-[500px] px-[20px] py-[10px] bg-[#20c7ff] text-white text-[19px] rounded-tl-none rounded-2xl left-0  shadow-gray-400 shadow-lg gap-[10px] flex flex-col"> 
      {image && (
        <img
          src={image}
          alt="sent"
          className="w-[120px] rounded-lg object-cover"
          onLoad={handleImageScroll}
        />
      )}
      {message && <span>{message}</span>}
    </div>
   
  </div>
  );
}

export default ReceiverMessage;
