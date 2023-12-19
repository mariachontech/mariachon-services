"use client";
import React from "react";
import { comfortaa } from "@/lib/fonts";
import Image from "next/image";
import { motion } from "framer-motion";

type Props = {};

const Filosofia = (props: Props) => {
  return (
    <section className="w-full h-auto  md:h-screen flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0 py-20 md:justify-evenly bg-mariachon_blue_light ">
      <div className="flex flex-col items-center justify-center w-11/12 md:w-1/2 h-1/2 md:h-screen gap-6 md:gap-14">
        <motion.div
          initial={{
            y: -200,
            opacity: 0,
          }}
          transition={{ duration: 2 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative w-[100px] h-[100px] md:w-[300px] md:h-[300px]  "
        >
          <Image src="/images/marketing/brain.png" alt="brain" fill />
        </motion.div>
        <motion.h3
          initial={{
            x: -200,
            opacity: 0,
          }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, x: 0 }}
          className={`text-[42px] md:text-7xl w-11/12 md:w-1/2 px-2 text-white text-start tracking-[14px] ${comfortaa.className} `}
        >
          Nuestra <br /> Filosofía
        </motion.h3>
      </div>
      <motion.div
        initial={{
          x: 200,
          opacity: 0,
        }}
        transition={{ duration: 3 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="flex flex-col justify-center item-center w-10/12 md:w-1/3  h-1/2 md:h-screen  "
      >
        <p className="text-sm md:text-lg  text-white  tracking-widest ">
          En el corazón de todo lo que hacemos está la creencia de que una marca
          poderosa va más allá de un logotipo atractivo. Es la suma de una
          estrategia cuidadosamente diseñada, una narrativa cautivadora y una
          ejecución impecable. Trabajamos incansablemente para comprender la
          esencia única de tu marca y traducirla en una experiencia que conecte
          con tu público objetivo de manera auténtica.
        </p>
      </motion.div>
    </section>
  );
};

export default Filosofia;
