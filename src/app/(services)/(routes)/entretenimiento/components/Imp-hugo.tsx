import { roboto } from "@/lib/fonts";
import Image from "next/image";
import React from "react";

type Props = {};

const ImpHugo = (props: Props) => {
  return (
    <div className="flex w-screen flex-col md:flex-row ">
      <div className="w-screen md:w-1/2 h-screen flex flex-col justify-center items-center gap-20">
        <h3
          className={`text-white  md:w-10/12 text-3xl md:text-6xl ${roboto.className}`}
        >
          Conoce a Mariachon Entretenimiento
        </h3>
        <p className="w-10/12 text-lg text-white">
          Autenticidad Mexicana: Colaboramos con músicos talentosos y
          apasionados que llevan en su sangre el alma de México. Cada nota es
          una expresión de la rica cultura mexicana.
        </p>
      </div>
      <div className=" relative w-full md:w-1/2 h-screen">
        <Image
          className="object-cover"
          src={"/images/Mariachon-Hugo.png"}
          alt="Mariachon Hugo"
          fill
        />
      </div>
    </div>
  );
};

export default ImpHugo;
