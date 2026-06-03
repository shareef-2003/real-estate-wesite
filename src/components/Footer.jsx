import { RiMailLine, RiSendPlaneFill } from "@remixicon/react";
import React from "react";
import { footerItems, socialIcons } from "../constants/data";
import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const Footer = () => {
  return (
    <footer className="pt-20 ">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false }}
        className="container grid gap-8 lg:gap-24"
      >
        {/* footer top */}
        <div
          className="grid gap-8 sm:grid-cols-2 md:grid-cols-[15fr_0.7fr_0.7fr_0.7fr] lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr_0.5fr]
        lg:gap-12"
        >
          {/* footer brand */}
          <motion.div variants={fadeInUp}>
            {/* logo */}
            <div>
              <img
                src="public\images\logo.png"
                alt="footer logo"
                width={114}
                height={34}
              />
            </div>
            {/* input field */}
            <div className="flex items-center gap-1.5 max-w-[305px] w-full relative mt-6 ">
              <span className="absolute top-1/2 left-4 -translate-y-1/2">
                <RiMailLine />
              </span>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-full p-5 
              outline-none border border-grey-15 rounded-lg focus:border-purple-700
               indent-8  "
              />
              <button
                className="absolute top-1/2 right-4 -translate-y-1/2 hover:text-purple-600 transition-colors 
              "
              >
                <RiSendPlaneFill />
              </button>
            </div>
          </motion.div>
          {/* footer list */}
          {footerItems.map((item) => (
            <motion.div variants={fadeInUp} key={item.id}>
              <p className="font-semibold text-white mb-2 ">{item.title}</p>
              <ul className="space-y-1.5">
                {item.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="hover:underline hover:text-white
                    transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        {/* footer bottom */}
        <div className="flex flex-wrap justify-between items-center pt-6 border-t border-grey-20 pb-12 ">
          <div>
            <motion.p variants={fadeInUp}>
              &copy; {new Date().getFullYear()} Estatien. All rights reserved.
              <span className="font-medium">By Shareef</span>
            </motion.p>
            <motion.a
              variants={fadeInUp}
              href="#"
              className="hover:underline hover:text-white"
            >
              Terms $ conditions
            </motion.a>
          </div>
          <motion.div
            variants={fadeIn}
            className="flex items-center gap-2 flex-wrap"
          >
            {socialIcons.map((item, index) => (
              <a
                href="https://www.facebook.com/Shareef.Drweesh"
                key={index}
                className="w-12 h-12 bg-grey-10
              flex items-center justify-center rounded-full hover:bg-grey-20 transition-colors"
              >
                {<item.icon />}
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
