import { roboto } from "@/lib/fonts";
import Image from "next/image";
import React from "react";

type Props = {};

const MusicaEnVivo = (props: Props) => {
  return (
    <div className="flex w-screen flex-col-reverse md:flex-row ">
      <div className=" relative w-full md:w-1/2 h-screen">
        <Image
          className="object-cover"
          src={"/images/Mariachon-enter.png"}
          alt="Mariachon Enter"
          fill
        />
      </div>
      <div className="w-full md:w-1/2 h-screen flex flex-col justify-center items-center gap-20">
        <h3
          className={`${roboto.className} w-10/12 text-white text-4xl md:text-6xl `}
        >
          Música en vivo
        </h3>
        <p className="w-10/12 text-white">
          Profesionalismo Garantizado: En Mariachon Entretenimiento los eventos
          de música en vivo, nos enorgullece nuestro compromiso con la
          excelencia. Colaboramos con mariachis que están altamente capacitados
          y vestidos con trajes impecables para asegurar una experiencia
          memorable.
        </p>
      </div>
    </div>
  );
};

export default MusicaEnVivo;
