import React, { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FaRegEdit } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { PiBellThin } from "react-icons/pi";
import {
  NavbarContainer,
  NavbarLogo,
  NavbarMenu,
  NavbarProfileImg,
  NavbarSearch,
  NavbarSearchInput,
  OpenApp,
  Write,
} from "./Navbar.styles";
import { BsArrowUpRight } from "react-icons/bs";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section>
      {isMobile && (
        <OpenApp>
          <p>Open in app</p>
          <BsArrowUpRight />
        </OpenApp>
      )}
      <NavbarContainer>
        <NavbarMenu>
          <FiMenu size={20} color="#bababa" />
          <NavbarLogo src="/src/assets/logo.png" alt="logo" />
          <NavbarSearch>
            <CiSearch size={20} color="#bababa" />
            <NavbarSearchInput type="text" placeholder="Search" />
          </NavbarSearch>
        </NavbarMenu>

        <NavbarMenu>
          <Write>
            <FaRegEdit size={20} color="#bababa" />
            <p>Write</p>
          </Write>

          {isMobile ? (
            <CiSearch size={20} color="#bababa" />
          ) : (
            <PiBellThin size={20} color="#bababa" />
          )}
          <NavbarProfileImg src="/src/assets/profile-img.jpg" alt="profile" />
        </NavbarMenu>
      </NavbarContainer>
    </section>
  );
};

export default Navbar;
