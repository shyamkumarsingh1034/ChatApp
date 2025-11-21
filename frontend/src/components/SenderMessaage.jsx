







import React, { useEffect, useRef } from "react";

function SenderMessaage({ image, message }) {
  const scroll = useRef();
  

  useEffect(() => {
    scroll?.current?.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  const handleImageScroll = () => {
    scroll?.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full flex justify-end">
      <div
        ref={scroll}
        className="max-w-[500px] px-4 py-2 bg-[rgb(23,151,194)] text-white text-[18px] rounded-2xl rounded-tr-none shadow-lg flex flex-col gap-2"
      >
        {image && (
          <img
            src={image}
            alt="sent"
            className="w-[130px] rounded-lg object-cover"
            onLoad={handleImageScroll}
          />
        )}
        {message && <span>{message}</span>}
      </div>
    </div>
  );
}

export default SenderMessaage;








