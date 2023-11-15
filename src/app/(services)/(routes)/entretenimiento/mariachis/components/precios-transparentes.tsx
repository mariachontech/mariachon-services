import { roboto } from "@/lib/fonts";
import Image from "next/image";
import React from "react";

type Props = {};

const PreciosTransparentes = (props: Props) => {
  return (
    <div className="flex w-screen flex-col md:flex-row bg-[#010A30] ">
      <div className=" relative w-full md:w-1/2 h-screen">
        <Image
          className="object-cover"
          src={"/images/Mariachon-AI.png"}
          alt="Mariachon Enter"
          fill
        />
      </div>
      <div className="w-full md:w-1/2 h-screen flex flex-col justify-center items-center gap-20">
        <h3
          className={`w-10/12 text-white text-3xl md:text-5xl  text-center ${roboto.className}`}
        >
          Precios Transparentes
        </h3>
        <p className="w-4/6 text-white text-center">
          <strong> Imagen Profesional:</strong> Nuestros mariachis no solo
          suenan bien, sino que también se ven bien. Con atuendos tradicionales
          y una presentación impecable, añaden un toque auténtico y elegante a
          tu celebración.
        </p>
      </div>
    </div>
  );
};

export default PreciosTransparentes;
