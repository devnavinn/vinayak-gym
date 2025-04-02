"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3, // Adjust this value for different delays
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="aboutus"
      className="w-full max-w-7xl mx-auto flex md:flex-row flex-col items-center justify-center px-4 py-12 md:py-16 overflow-hidden"
    >
      <motion.div
        ref={ref}
        className="w-full md:w-1/2 flex justify-center items-center"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={itemVariants}>
          <Image
            src={"/aboutus.jpg"}
            alt="Vinayank-gym "
            className="h-96 object-contain"
            width={500}
            height={500}
          />
        </motion.div>
      </motion.div>
      <motion.div
        className="flex-1 flex flex-col p-5"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h1
          className="text-primary text-sm tracking-wide font-bold"
          variants={itemVariants}
        >
          About Us
        </motion.h1>
        <motion.h1
          className="text-3xl md:text-4xl lg:text-5xl font-semibold text-black mt-5 leading-snug"
          variants={itemVariants}
        >
          Unleashing Strength, One Workout at a Time
        </motion.h1>
        <motion.p className="text-gray-600  my-5" variants={itemVariants}>
          {`At Vinayak Gym, we are dedicated to helping you achieve your fitness
          goals with state-of-the-art equipment, expert trainers, and a
          motivating environment. Whether you're a beginner or a pro, we provide
          the support and space you need to push your limits and transform your
          body.`}
        </motion.p>
        <motion.div
          className="flex flex-row items-center space-x-5"
          variants={itemVariants}
        >
          <div className="shrink-0">🏋️‍♂️</div>
          <div className="flex flex-col">
            <h2 className="text-xl md:text-2xl text-black font-semibold">
              Empowering You to Reach Your Peak Performance
            </h2>
            <p className="text-sm md:text-base text-gray-600 ">
              Our mission is to inspire and support individuals on their fitness
              journey by offering a well-equipped gym, expert guidance, and a
              community that motivates you to achieve your best self.
            </p>
          </div>
        </motion.div>
        <motion.div
          className="flex flex-row items-center space-x-5 mt-5"
          variants={itemVariants}
        >
          <div className="shrink-0"> 🔥</div>
          <div className="flex flex-col">
            <h2 className="text-xl md:text-2xl text-black font-semibold">
              {` More Than a Gym, It's a Lifestyle`}
            </h2>
            <p className="text-sm md:text-base text-gray-600 ">
              We offer world-class facilities, personalized training programs,
              and a supportive fitness community that helps you stay consistent,
              push your boundaries, and make fitness a way of life.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutUs;
