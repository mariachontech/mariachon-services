import Image from "next/image";
import React from "react";
import ButtonCTO from "../ButtonCTO";
import Link from "next/link";

type Props = {
  title?: string;
  paragraph1?: string;
  paragraph2?: string;
  imageUrl?: string;
  invert?: boolean;
};

const Inform = ({ title, paragraph1, paragraph2, imageUrl, invert }: Props) => {
  return (
    <div
      className={`w-screen  flex flex-col md:flex-row justify-center items-center ${
        invert && "flex-row-reverse"
      }`}
    >
      <div className="w-screen md:w-1/2 h-screen flex flex-col justify-center items-center gap-10">
        <h3 className="text-white text-5xl  font-bold">
          {title || "Mariachis"}
        </h3>
        <p className="text-white w-11/12 md:w-8/12 m-0 p-0  text-lg md:text-xl">
          {paragraph1 || "¿Quieres una fiesta llena de alegría y tradición?"}
        </p>
        {paragraph2 && (
          <p className="text-white w-11/12 md:w-8/12 text-lg md:text-xl">
            {paragraph2 ||
              "Nuestros mariachis son perfectos para amenizar tu evento social"}
          </p>
        )}

        <Link href="/entretenimiento/mariachis">
          <ButtonCTO text="Más informes" onClick={() => {}} />
        </Link>
      </div>
      <div className="relative w-screen md:w-1/2 h-screen">
        <Image
          className="object-cover"
          src={imageUrl || "/images/mariachon_violin.png"}
          alt="Traje"
          fill
        />
      </div>
    </div>
  );
};

export default Inform;
