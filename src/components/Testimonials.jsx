import React from "react";
import Title from "./Title";
import { testimonialsItems } from "../constants/data";
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiStarFill,
} from "@remixicon/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, Autoplay } from "swiper/modules";
import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const Testimonials = () => {
  return (
    <section className="section">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false }}
        className="container"
      >
        {/* title */}
        <Title
          title="What Our Clients Say"
          text="Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs."
        />
        {/* card wrapper */}
        <motion.div variants={fadeIn}>
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".prev-btn",
              nextEl: ".next-btn",
            }}
            autoplay={{
              delay: 3000,
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
            }}
            breakpoints={{
              768: { slidesPerView: 1.5 },
              1200: { slidesPerView: 2.5 },
            }}
            spaceBetween={30}
            loop={true}
            className="mt-10 lg:mt-14 "
          >
            {testimonialsItems.map((item) => (
              //card
              <SwiperSlide
                key={item.id}
                className="border border-grey-15
            p-6 rounded-lg lg:p-10"
              >
                {/* stars */}
                <div className="flex gap-1.5 items-center text-amber-500 ">
                  <RiStarFill
                    className="ring ring-grey-15 rounded-full"
                    size={24}
                  />
                  <RiStarFill
                    className="ring ring-grey-15 rounded-full"
                    size={24}
                  />
                  <RiStarFill
                    className="ring ring-grey-15 rounded-full"
                    size={24}
                  />
                  <RiStarFill
                    className="ring ring-grey-15 rounded-full"
                    size={24}
                  />
                  <RiStarFill
                    className="ring ring-grey-15 rounded-full"
                    size={24}
                  />
                </div>
                {/* card content */}
                <div className="my-4 ">
                  <h4>{item.title}</h4>
                  <p className="text-base ">{item.text}</p>
                </div>
                {/* author info */}
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p>{item.residential}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
        {/* navigation btn */}
        <motion.div variants={fadeIn} className="flex items-center mt-10 gap-5">
          <button className=" prev-btn w-12 h-12 ring ring-grey-20 flex items-center justify-center rounded-full hover:bg-grey-10 transition-colors active:bg-grey-15 aspect-square">
            <RiArrowLeftSLine size={30} />
          </button>
          <button
            className="next-btn w-12 h-12 ring ring-grey-20 flex items-center justify-center rounded-full hover:bg-grey-10 transition-colors active:bg-grey-15
                  aspect-square"
          >
            <RiArrowRightSLine size={30} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
