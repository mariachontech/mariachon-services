"use client";
import React from "react";
import { motion } from "framer-motion";

type Props = {};

function BackGrounCircles({}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        scale: [1, 2, 2, 3, 1],
        opacity: [0.1, 0.2, 0.4, 0.8, 0.1, 1.0],
        borderRadius: ["20%", "20%", "50%", "80%", "20%"],
      }}
      transition={{
        duration: 2.5,
      }}
      className=" relative flex justify-center items-center"
    >
      <div className="absolute border border-mariachon-orange rounded-full opacity-20 h-[50vh] w-[50vh]  mt-80 md:mt-48 animate-pulse" />
      <div className="absolute border border-[#D9D9D9] rounded-full h-[65vh] w-[65vh] mt-80 md:mt-48" />
      <div className="absolute border border-mariachon-orange rounded-full opacity-20 h-[80vh] w-[80vh] mt-80 md:mt-48 animate-pulse" />
      <div className="absolute border border-[#D9D9D9] rounded-full h-[95vh] w-[95vh] mt-80 md:mt-48 " />
    </motion.div>
  );
}

export default BackGrounCircles;
