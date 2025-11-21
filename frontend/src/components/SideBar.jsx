











// // src/components/SideBar.jsx
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import dp from "../assets/dp.webp";
// import { IoIosSearch } from "react-icons/io";
// import { RxCross2 } from "react-icons/rx";
// import { BiLogOutCircle } from "react-icons/bi";
// import axios from "axios";
// import { serverUrl } from "../main";
// import {
//   setOtherUsers,
//   setUserData,
//   setSelectedUser,
//   setSearchData,
// } from "../redux/userSlice";
// import { useNavigate } from "react-router-dom";

// function SideBar() {
//   const {
//     userData,
//     otherUsers = [],
//     selectedUser,
//     onlineUsers = [],
//     searchData = [],
//   } = useSelector((state) => state.user);

//   const [search, setSearch] = useState(false);
//   const [input, setInput] = useState("");

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.get(`${serverUrl}/api/auth/logout`, {
//         withCredentials: true,
//       });
//       dispatch(setUserData(null));
//       dispatch(setOtherUsers([]));
//       navigate("/login");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleSearch = async () => {
//     if (!input.trim()) {
//       dispatch(setSearchData([]));
//       return;
//     }

//     try {
//       const result = await axios.get(
//         `${serverUrl}/api/user/search?query=${encodeURIComponent(input)}`,
//         { withCredentials: true }
//       );
//       dispatch(setSearchData(result.data || []));
//     } catch (error) {
//       console.error("search error:", error);
//       dispatch(setSearchData([]));
//     }
//   };

//   useEffect(() => {
//     const t = setTimeout(() => {
//       if (input.trim().length > 0) handleSearch();
//       else dispatch(setSearchData([]));
//     }, 200);

//     return () => clearTimeout(t);
//   }, [input]);

//   return (
//     <div
//       className={`lg:w-[30%] w-full overflow-hidden lg:block ${
//         !selectedUser ? "block" : "hidden"
//       } bg-slate-200 relative`}
//     >
//       {/* Logout Button */}
//       <div
//         className="w-[60px] h-[60px] mt-[10px] rounded-full flex justify-center items-center shadow-gray-500 text-gray-700 shadow-lg bg-[#20c7ff] fixed bottom-[20px] left-[10px] cursor-pointer z-50"
//         onClick={handleLogout}
//       >
//         <BiLogOutCircle className="w-[25px] h-[25px]" />
//       </div>

//       {/* 🌟 Updated Search Result UI */}
//       {input.length > 0 && (
//         <div
//           className="
//             absolute top-[250px] left-0
//             w-full max-h-[55vh]
//             overflow-y-auto
//             bg-white rounded-xl
//             shadow-2xl z-[200]
//             p-3 animate-fadeSlide
//           "
//         >
//           {searchData.length === 0 ? (
//             <div className="p-6 text-center text-gray-500 text-lg">
//               No users found
//             </div>
//           ) : (
//             searchData.map((user) => (
//               <div
//                 key={user._id}
//                 className="
//                   w-full h-[80px]
//                   flex items-center gap-4
//                   bg-gray-50
//                   hover:bg-[#e0f7ff]
//                   transition-all duration-200
//                   cursor-pointer
//                   px-4 py-2
//                   rounded-lg
//                   shadow-sm hover:shadow-md
//                   mb-2
//                 "
//                 onClick={() => {
//                   dispatch(setSelectedUser(user));
//                   setInput("");
//                   setSearch(false);
//                   dispatch(setSearchData([]));
//                 }}
//               >
//                 <div className="relative">
//                   <img
//                     src={user.image || dp}
//                     className="w-[55px] h-[55px] rounded-full object-cover shadow-md"
//                   />
//                   {onlineUsers.includes(user._id) && (
//                     <span
//                       className="
//                         w-[12px] h-[12px]
//                         rounded-full absolute bottom-1 right-1
//                         bg-[#31ff20] border-white border-[2px]
//                       "
//                     />
//                   )}
//                 </div>

//                 <div className="flex flex-col">
//                   <h1 className="text-gray-800 font-semibold text-[18px]">
//                     {user.name || user.userName}
//                   </h1>
//                   <p className="text-gray-500 text-[14px]">@{user.userName}</p>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       )}

//       {/* Header */}
//       <div className="w-full h-[300px] bg-[#20c7ff] rounded-b-[30%] shadow-lg flex flex-col justify-center px-[20px]">
//         <h1 className="text-white font-bold text-[25px]">Chatify</h1>

//         <div className="w-full flex justify-between items-center">
//           <h1 className="text-gray-800 font-bold text-[25px]">
//             Hii, {userData?.name || "User"}
//           </h1>

//           <div
//             className="w-[60px] h-[60px] rounded-full shadow-lg bg-white cursor-pointer overflow-hidden"
//             onClick={() => navigate("/profile")}
//           >
//             <img
//               src={userData?.image || dp}
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>

//         {/* Search + Online users */}
//         <div className="w-full flex items-center gap-[20px] overflow-y-auto py-[15px]">
//           {!search && (
//             <div
//               className="w-[60px] h-[60px] rounded-full flex justify-center items-center bg-white shadow-lg cursor-pointer"
//               onClick={() => setSearch(true)}
//             >
//               <IoIosSearch className="w-[25px] h-[25px]" />
//             </div>
//           )}

//           {search && (
//             <div className="w-full h-[60px] bg-white shadow-lg rounded-full flex items-center px-[15px] gap-[10px]">
//               <IoIosSearch className="w-[25px] h-[25px]" />
//               <input
//                 type="text"
//                 className="w-full text-[17px] outline-none"
//                 placeholder="search users..."
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//               />
//               <RxCross2
//                 className="w-[25px] h-[25px] cursor-pointer"
//                 onClick={() => {
//                   setSearch(false);
//                   setInput("");
//                   dispatch(setSearchData([]));
//                 }}
//               />
//             </div>
//           )}

//           {!search &&
//             otherUsers.map(
//               (user) =>
//                 onlineUsers.includes(user._id) && (
//                   <div
//                     key={user._id}
//                     className="relative w-[60px] h-[60px] rounded-full shadow-lg overflow-hidden cursor-pointer"
//                     onClick={() => dispatch(setSelectedUser(user))}
//                   >
//                     <img
//                       src={user.image || dp}
//                       className="w-full h-full object-cover"
//                     />
//                     <span className="w-[12px] h-[12px] bg-[#31ff20] rounded-full absolute bottom-[6px] right-[6px] border-white border" />
//                   </div>
//                 )
//             )}
//         </div>
//       </div>

//       {/* Users List */}
//       <div className="w-full overflow-auto flex flex-col gap-[20px] items-center mt-[20px] pb-[100px]">
//         {otherUsers.map((user) => (
//           <div
//             key={user._id}
//             className="
//               w-[95%] h-[60px]
//               flex items-center gap-[20px]
//               bg-white rounded-full shadow-lg
//               hover:bg-[#b2ccdf]
//               cursor-pointer px-4
//             "
//             onClick={() => dispatch(setSelectedUser(user))}
//           >
//             <div className="relative w-[60px] h-[60px] rounded-full overflow-hidden">
//               <img
//                 src={user.image || dp}
//                 className="w-full h-full object-cover"
//               />
//               {onlineUsers.includes(user._id) && (
//                 <span className="w-[12px] h-[12px] bg-[#31ff20] rounded-full absolute bottom-[6px] right-[6px]" />
//               )}
//             </div>

//             <h1 className="text-gray-800 font-semibold text-[20px]">
//               {user.name || user.userName}
//             </h1>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default SideBar;














import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import dp from "../assets/dp.webp";
import { IoIosSearch } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { BiLogOutCircle } from "react-icons/bi";
import axios from "axios";
import { serverUrl } from "../main";
import {
  setOtherUsers,
  setUserData,
  setSelectedUser,
  setSearchData,
} from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

function SideBar() {
  const {
    userData,
    otherUsers = [],
    selectedUser,
    onlineUsers = [],
    searchData = [],
  } = useSelector((state) => state.user);

  const [search, setSearch] = useState(false);
  const [input, setInput] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      dispatch(setUserData(null));
      dispatch(setOtherUsers([]));
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async () => {
    if (!input.trim()) {
      dispatch(setSearchData([]));
      return;
    }

    try {
      const result = await axios.get(
        `${serverUrl}/api/user/search?query=${encodeURIComponent(input)}`,
        { withCredentials: true }
      );
      dispatch(setSearchData(result.data || []));
    } catch (error) {
      console.error("search error:", error);
      dispatch(setSearchData([]));
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      if (input.trim().length > 0) handleSearch();
      else dispatch(setSearchData([]));
    }, 200);

    return () => clearTimeout(t);
  }, [input]);

  return (
    <div
      className={`lg:w-[30%] w-full overflow-hidden lg:block ${
        !selectedUser ? "block" : "hidden"
      } bg-slate-200 relative`}
    >
      {/* Logout Button */}
      <div
        className="w-[60px] h-[60px] mt-[10px] rounded-full flex justify-center items-center shadow-gray-500 text-gray-700 shadow-lg bg-[#20c7ff] fixed bottom-[20px] left-[10px] cursor-pointer z-50"
        onClick={handleLogout}
      >
        <BiLogOutCircle className="w-[25px] h-[25px]" />
      </div>

      {/* Search UI */}
      {input.length > 0 && (
        <div
          className="absolute top-[250px] left-0 w-full max-h-[55vh] overflow-y-auto bg-white rounded-xl shadow-2xl z-[200] p-3 animate-fadeSlide"
        >
          {searchData.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-lg">
              No users found
            </div>
          ) : (
            searchData.map((user) => (
              <div
                key={user._id}
                className="
                  w-full h-[80px]
                  flex items-center gap-4
                  bg-gray-50
                  hover:bg-[#20c7ff]
                  transition-all duration-200
                  cursor-pointer
                  px-4 py-2
                  rounded-lg
                  shadow-sm hover:shadow-md
                  mb-2
                "
                onClick={() => {
                  dispatch(setSelectedUser(user));
                  setInput("");
                  setSearch(false);
                  dispatch(setSearchData([]));
                }}
              >
                <div className="relative">
                  <img
                    src={user.image || dp}
                    className="w-[55px] h-[55px] rounded-full object-cover shadow-md"
                  />
                  {onlineUsers.includes(user._id) && (
                    <span
                      className="w-[12px] h-[12px] rounded-full absolute bottom-1 right-1 bg-[#31ff20] border-white border-[2px]"
                    />
                  )}
                </div>

                <div className="flex flex-col">
                  <h1 className="text-gray-800 font-semibold text-[18px]">
                    {user.name || user.userName}
                  </h1>
                  <p className="text-gray-500 text-[14px]">@{user.userName}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Header */}
      <div className="w-full h-[300px] bg-[#20c7ff] rounded-b-[30%] shadow-lg flex flex-col justify-center px-[20px]">
        <h1 className="text-white font-bold text-[25px]">Chatify</h1>

        <div className="w-full flex justify-between items-center">
          <h1 className="text-gray-800 font-bold text-[25px]">
            Hii, {userData?.name || "User"}
          </h1>

          <div
            className="w-[60px] h-[60px] rounded-full shadow-lg bg-white cursor-pointer overflow-hidden"
            onClick={() => navigate("/profile")}
          >
            <img
              src={userData?.image || dp}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Search + Online Users */}
        <div className="w-full flex items-center gap-[20px] overflow-y-auto py-[15px]">
          {!search && (
            <div
              className="w-[60px] h-[60px] rounded-full flex justify-center items-center bg-white shadow-lg cursor-pointer"
              onClick={() => setSearch(true)}
            >
              <IoIosSearch className="w-[25px] h-[25px]" />
            </div>
          )}

          {search && (
            <div className="w-full h-[60px] bg-white shadow-lg rounded-full flex items-center px-[15px] gap-[10px]">
              <IoIosSearch className="w-[25px] h-[25px]" />
              <input
                type="text"
                className="w-full text-[17px] outline-none"
                placeholder="search users..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <RxCross2
                className="w-[25px] h-[25px] cursor-pointer"
                onClick={() => {
                  setSearch(false);
                  setInput("");
                  dispatch(setSearchData([]));
                }}
              />
            </div>
          )}

          {!search &&
            otherUsers.map(
              (user) =>
                onlineUsers.includes(user._id) && (
                  <div
                    key={user._id}
                    className="relative w-[60px] h-[60px] rounded-full shadow-lg overflow-hidden cursor-pointer hover:bg-[#20c7ff]"
                    onClick={() => dispatch(setSelectedUser(user))}
                  >
                    <img
                      src={user.image || dp}
                      className="w-full h-full object-cover"
                    />
                    <span className="w-[12px] h-[12px] bg-[#31ff20] rounded-full absolute bottom-[6px] right-[6px] border-white border" />
                  </div>
                )
            )}
        </div>
      </div>

      {/* Users List */}
      <div className="w-full overflow-auto flex flex-col gap-[20px] items-center mt-[20px] pb-[100px]">
        {otherUsers.map((user) => (
          <div
            key={user._id}
            className="
              w-[95%] h-[60px]
              flex items-center gap-[20px]
              bg-white rounded-full shadow-lg
              hover:bg-[#20c7ff]
              cursor-pointer px-4
            "
            onClick={() => dispatch(setSelectedUser(user))}
          >
            <div className="relative w-[60px] h-[60px] rounded-full overflow-hidden">
              <img
                src={user.image || dp}
                className="w-full h-full object-cover"
              />
              {onlineUsers.includes(user._id) && (
                <span className="w-[12px] h-[12px] bg-[#31ff20] rounded-full absolute bottom-[6px] right-[6px]" />
              )}
            </div>

            <h1 className="text-gray-800 font-semibold text-[20px]">
              {user.name || user.userName}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SideBar;
