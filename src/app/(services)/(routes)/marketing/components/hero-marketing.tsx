import React from "react";
import NavBar from "./nav-bar";
import Image from "next/image";
import BackGrounCircles from "./background-cicles";
import { comfortaa } from "@/lib/fonts";

type Props = {};

const HeroMarketing = (props: Props) => {
  return (
    <header className=" bg-[#E66400] w-[100vw] h-[100vh] flex flex-col justify-center items-center gap-4 ">
      <NavBar />
      <BackGrounCircles />
      <div>
        <Image
          src="/images/marketing/Logo.png"
          alt="logo"
          width={200}
          height={200}
        />
      </div>
      <p
        className={`text-white w-3/5 text-center ${comfortaa.className} text-sm `}
      >
        En el apasionante mundo de la mercadotecnia, donde cada marca es única,
        nosotros destacamos como líderes en la estrategia, creación y desarrollo
        de marcas impactantes.
      </p>
    </header>
  );
};

export default HeroMarketing;
