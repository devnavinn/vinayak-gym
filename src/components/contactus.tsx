"use client";
import React from "react";
import Image from "next/image";
import ContactUsForm from "@/form/contact-us-form";
import { motion } from "framer-motion";
const Contactus = () => {
  return (
    <section
      id="contactus"
      className="w-full max-w-7xl mx-auto px-4 py-10 lg:py-16 overflow-hidden"
    >
      <motion.div
        className="w-full flex flex-col md:flex-row p-5"
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
      >
        <div className="flex flex-col ">
          <div className="max-w-xl">
            <h4 className="text-primary text-sm tracking-wide  font-bold ">
              CONTACT US
            </h4>
            <h2 className="text-3xl md:text-4xl lg:text-5xl  font-semibold text-black my-5 leading-snug">
              Push Your Limits – Let’s Connect!
            </h2>
            <p className=" text-base text-[#AAAAAA] py-5">{`Got questions about memberships, training programs, or personal coaching? We’re here to help! Reach out to us and take the first step toward your fitness goals. Whether you're a beginner or a pro, our team is ready to guide you on your journey. Let’s get stronger together!`}</p>
          </div>
          <ContactUsForm />
        </div>
        <div className="flex-1 order-first md:order-last flex justify-center items-center">
          <Image
            src="/contact.webp"
            alt="Contact Us"
            width={500}
            height={500}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Contactus;
