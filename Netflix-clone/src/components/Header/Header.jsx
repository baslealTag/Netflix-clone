import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Net from "../../assets/Images/Netflix.png";
const Header = () => {
  return (
    <div className="sticky top-0 flex items-center h-[10vh]  bg-slate-300 transition-all z-1 border border-red-500">
      <div className=" flex justify-between items-center border border-blue-400  w-[90%] mx-auto">
        <div className="flex  border border-slate-800 items-center no-underline cursor-pointer">
          <ul className="flex cursor-pointer justify-between  w-170 ">
            <img src={Net} alt="Netflix IMG" className="h-10 w-25" />

            <li>Home</li>
            <li>Tvshow</li>
            <li>My list</li>
            <li>Movies</li>
            <li>Latest</li>
            <li>Brows by Language</li>
          </ul>
        </div>
        <div className="w-37 flex justify-around no-underline cursor-pointer">
          <ul className="flex  w-50 justify-around cursor-pointer items-center">
            <li>
              {" "}
              <SearchIcon />
            </li>

            <li>
              {" "}
              <NotificationsActiveIcon />
            </li>
            <li>
              {" "}
              <AccountBoxIcon />
            </li>
            <li>
              {" "}
              <ArrowDropDownIcon />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
