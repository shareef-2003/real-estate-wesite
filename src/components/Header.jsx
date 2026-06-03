import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import React, { useState } from "react";
import { navItems } from "../constants/data";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleclick = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <header
      className="w-full py-4 lg:py-5 border border-grey-15
  bg-grey-10"
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <a href="#">
          <img src="/images/logo.png" alt="logo" width={114} height={34} />
        </a>
        {/* mobile menu */}
        <nav className={`navbar ${isMenuOpen ? "active" : ""}`}>
          {/* close btn */}
          <button
            className="absolute top-10 right-10 ring ring-grey-30 "
            onClick={handleclick}
          >
            <RiCloseLine size={30} />
          </button>
          {/* list */}
          <ul className="text-center space-y-3.5 ">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-lg hover:text-white transition-colors 
                "
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {/* contact btn */}
          <button className="primary-btn mt-10">contact us</button>
        </nav>
        {/* menu btn */}
        <button className="lg:hidden" onClick={handleclick}>
          <RiMenuLine size={30} />
        </button>
        {/* lg menu */}
        <ul className="max-lg:hidden flex items-center gap-10">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className="hover:text-white transition-colors text-lg"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {/* lg contact btn */}
        <button className="max-lg:hidden primary-btn">contact us</button>
      </div>
    </header>
  );
};

export default Header;
