import React from "react";
import "./Header.css";
import logo from "../../../assets/logo.png";
import CallIcon from '@mui/icons-material/Call';
import MailIcon from '@mui/icons-material/Mail';


const Header = () => {
  return (
    <header className="header">
      {/* Top Navbar */}
      <div className="top-bar">
        <div className="logo">
          <img src={logo} alt="School Logo" />
          <div>
            <h2>SANSKRITI PUBLIC SCHOOL</h2>
            <p>Affiliated to CBSE, New Delhi</p>
          </div>
        </div>

        <div className="top-links">
            <CallIcon/>
          <a href="#">+91 8396035037</a>
            <MailIcon/>
          <a href="#">spskhandra@gmail.com</a>
        </div>
      </div>

      {/* Main Menu */}
      <nav className="menu">
        <a href="/">Home</a>
        <a href="/fac">Facilities</a>
        <a href="/gallery">Gallery</a>
        <a href="/dis">Mandatory Public Disclosure</a>
        <a href="/about">About Us</a>
        <a href="/contact">Contact Us</a>
      </nav>









    </header>
  );
};

export default Header;