"use client";
import React from "react";
import Image from "next/image";
import ContactUsForm from "@/form/contact-us-form";
import { motion } from "framer-motion";
const Contactus = ({ t }: any) => {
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
            <h1 className="text-primary text-sm tracking-wide  font-bold ">
              {t.h1}
            </h1>
            <h1 className="text-3xl md:text-4xl lg:text-5xl  font-semibold text-black my-5 leading-snug">
              {t.h2}
            </h1>
            <p className=" text-base text-[#AAAAAA] py-5">{t.desc}</p>
          </div>
          <ContactUsForm t={t} />
        </div>
        <div className="flex-1 order-first md:order-last flex justify-center items-center">
          <Image
            src="/assets/contact.png"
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
