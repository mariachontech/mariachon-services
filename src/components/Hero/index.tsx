"use client";

import React, { useState } from "react";
import Image from "next/image";

import { useTypewriter, Cursor } from "react-simple-typewriter";
import { motion } from "framer-motion";

import NavBar from "../NavBar";
import MenuModal from "../MenuModal";
import Link from "next/link";
import { comfortaa } from "@/lib/fonts";

type Props = {
  isSubmenu?: Boolean;
};

const Hero = ({ isSubmenu }: Props) => {
  const [visible, setVisible] = useState(false);
  const [text, count] = useTypewriter({
    words: [
      "MARIACHON",
      "<Entretenimiento />",
      "<Marketing />",
      "<Tecnología />",
    ],
    loop: true,
    delaySpeed: 2000,
  });
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <motion.div
        initial={{
          x: -500,
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          x: 0,
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.5,
        }}
        className="absolute top-0 cursor-pointer"
        onClick={() => setVisible(true)}
      >
        <NavBar />
      </motion.div>
      <Link href={"/"}>
        <div className="relative w-[230px] h-[150px] md:w-[350px] md:h-[150px]">
          <Image
            className="object-contain md:object-cover animate-pulse cursor-pointer"
            src={"/images/mariachon.png"}
            alt="Mariachon Company"
            fill
          />
        </div>
      </Link>
      <h1
        className={`text-white text-3xl md:text-5xl font-comforta font-normal mt-4 ${comfortaa.className}`}
      >
        <span>{text}</span>
        <Cursor cursorColor="#F7AB0A" />
      </h1>
      {isSubmenu && (
        <div className="pt-5">
          <Link href="/entretenimiento">
            <button className="heroButton">Entretenimiento</button>
          </Link>
          <Link href="/entretenimiento/mariachis">
            <button className="heroButton">Mariachis</button>
          </Link>
          <Link href="/marketing">
            <button className="heroButton">Marketing</button>
          </Link>
          <Link href="/#diseño-web">
            <button className="heroButton">Tecnología</button>
          </Link>
        </div>
      )}
      <motion.div
        initial={{
          x: 500,
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          x: 0,
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.5,
        }}
        className="w-screen flex justify-center"
      >
        <p className="w-11/12  md:w-8/12 text-white mt-24 px-10">
          Somos una compañía que une la creatividad del entretenimiento, la
          efectividad del marketing, y la magia de la tecnología para crear
          experiencias innovadoras para tu empresa.
        </p>
      </motion.div>
      <MenuModal visible={visible} setVisible={setVisible} />
    </div>
  );
};

export default Hero;
