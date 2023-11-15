"use client";
import MenuModal from "@/components/MenuModal";
import NavBar from "@/components/NavBar";
import { roboto } from "@/lib/fonts";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

type Props = {};

const HeadMariachis = (props: Props) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="w-screen h-screen relative flex flex-col justify-center items-center">
      <div className="absolute top-0 z-20" onClick={() => setVisible(true)}>
        <NavBar />
      </div>

      <Image
        className="object-cover"
        src={"/images/Mariachon-head.png"}
        alt=""
        fill
      />
      <div className=" flex flex-col justify-center items-center w-screen h-screen md:h-2/5 bg-[#000742]/80 z-10 gap-4  md:mt-40">
        <Link href="/">
          <Image
            className="cursor-pointer"
            src={"/images/Mariachon-logo.png"}
            alt="mariachon logo"
            width={200}
            height={200}
          />
        </Link>
        <h2 className={`${roboto.className} text-white text-2xl md:text-3xl `}>
          Conectando emociones
        </h2>
        <p className="text-white text-lg px-4 md:px-0  pt-10 text-center">
          ¡Mariachis a Tu Alcance! La Mejor Experiencia Musical en un Solo Clic
        </p>
      </div>
      <MenuModal visible={visible} setVisible={setVisible} />
    </div>
  );
};

export default HeadMariachis;
