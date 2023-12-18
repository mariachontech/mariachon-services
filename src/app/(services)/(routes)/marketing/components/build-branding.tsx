"use client";
import { comfortaa } from "@/lib/fonts";
import { motion } from "framer-motion";

import React from "react";

type Props = {};

const BuildBranding = (props: Props) => {
  return (
    <section className="w-full h-[60vh] md:h-[40vh] bg-mariachon_blue flex items-center justify-center">
      <motion.div
        initial={{
          x: -200,
          opacity: 0,
        }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        <h2
          className={`${comfortaa.className} text-xl text-white tracking-widest text-center md:text-start px-4 md:px-0`}
        >
          No solo construimos marcas; construimos experiencias memorables que
          resuenan con tu audiencia.
        </h2>
      </motion.div>
    </section>
  );
};

export default BuildBranding;
