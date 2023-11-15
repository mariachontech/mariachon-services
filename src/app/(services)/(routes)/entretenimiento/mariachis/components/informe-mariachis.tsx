import ButtonCTO from "@/components/ButtonCTO";
import React from "react";

type Props = {};

const InformeMariachis = (props: Props) => {
  return (
    <div className="w-screen h-screen bg-[#010A30] flex flex-col justify-center items-center gap-40">
      <p className="text-white bg-[#010A30] text-lg w-4/6 text-center">
        ¿Buscas darle un toque especial a tu próximo evento? ¡No busques más!
        Nuestra plataforma de contratación de mariachis te ofrece la manera más
        segura y sencilla de traer la magia de la música mariachi a tus
        celebraciones. En Mariachon App, garantizamos calidad, disponibilidad y
        precios que se ajustan a tus necesidades.
      </p>

      <a href="http://www.mariachon.com" target="_blank">
        <ButtonCTO text="Más informes" onClick={() => {}} />
      </a>
    </div>
  );
};

export default InformeMariachis;
