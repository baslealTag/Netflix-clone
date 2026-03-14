import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
const Footer = () => {
  return (
    <div className="border border-slate-950">
      <div className="flex border border-blue-700">
        <div className="flex justify-around border border-pink-500 w-[90%]">
          <div>
            <div className="flex  border border-red-500 justify-around ">
              <FacebookIcon />
              <InstagramIcon />
              <YouTubeIcon />
            </div>
            <ul>
              <li>Audio Description</li>

              <li>Investor Relation</li>

              <li>Legal Notice</li>
              <div>&copy; 1997-2924 Nextflix, inv.</div>
            </ul>
          </div>
          <div>
            <ul>
              <li>Help Cneter</li>
              <li>Jobs</li>
              <li>Cookie Performance</li>
            </ul>
          </div>
          <div>
            {" "}
            <ul>
              <li>Contacts</li>
              <li>Terms of use</li>
              <li>Corporate Information </li>
            </ul>
          </div>
          <div>
            <ul>
              <li>Media center</li>
              <li>Privacy</li>
              <li>Contact us</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
