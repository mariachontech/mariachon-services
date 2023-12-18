import { comfortaa } from "@/lib/fonts";
import Image from "next/image";
import React from "react";

type Props = {};

const WebPages = (props: Props) => {
  return (
    <section className="relative w-full h-auto md:h-screen p-0 mb-2 md:m-0 ">
      <div className="h-[90%] md:h-auto w-full bg-mariachon_orange flex flex-col md:flex-row justify-center items-center md:justify-end md:items-start  py-12">
        <div className="w-screen md:w-2/3  flex flex-col md:flex-row items-center justify-start  space-y-8 md:space-y-0 ">
          <div className="h-auto md:h-full  w-full md:w-3/5  flex items-center justify-center ">
            <h3
              className={`text-6xl md:text-[90px] text-center  text-white ${comfortaa.className} `}
            >
              Páginas web
            </h3>
          </div>
          <div className="h-full w-screen md:w-2/5 flex flex-row md:flex-col  items-center justify-center gap-8 md:gap-12">
            <div className="relative w-[60px] h-[60px] md:w-[80px] md:h-[80px]">
              <Image
                className="object-contain"
                src={"/images/marketing/light.png"}
                alt="light"
                fill
              />
            </div>
            <div className="relative w-[60px] h-[60px] md:w-[80px] md:h-[80px]">
              <Image
                className="object-contain"
                src={"/images/marketing/pencil.png"}
                alt="light"
                fill
              />
            </div>
            <div className="relative w-[60px] h-[60px] md:w-[80px] md:h-[80px]">
              <Image
                className="object-contain"
                src={"/images/marketing/arrow.png"}
                alt="light"
                fill
              />
            </div>
          </div>
        </div>
      </div>
      <div className="h-[10%] w-full " />

      <div className="md:absolute w-screen h-auto  bottom-0 md:h-[40%]  z-40 grid grid-cols-1 md:grid-cols-3 gap-2  text-white">
        <div className="bg-mariachon_blue flex flex-col items-center justify-center gap-2 md:gap-4 py-10 md:py-0">
          <h4 className="text-2xl font-bold">Estrategia de Marca</h4>
          <p className="w-9/12 ">
            Diseñamos estrategias de marca que van más allá de los límites
            convencionales. Desde la investigación exhaustiva hasta la
            definición de la voz de la marca, estamos comprometidos a posicionar
            tu marca en la mente de tus clientes.
          </p>
        </div>
        <div className="bg-mariachon_blue flex flex-col items-center justify-center gap-2 md:gap-4 py-10 md:py-0">
          <h4 className="text-2xl font-bold"> Creación de Marca</h4>
          <p className="w-9/12 ">
            Convierte tu visión en realidad con nuestro equipo de diseñadores
            creativos. Desarrollamos identidades visuales impactantes que
            cuentan la historia de tu marca de una manera única y memorable.{" "}
          </p>
        </div>
        <div className="bg-mariachon_blue flex flex-col items-center justify-center gap-2 md:gap-4 py-10 md:py-0">
          <h4 className="text-2xl font-bold"> Desarrollo de Marca</h4>
          <p className="w-9/12 ">
            No se trata solo de lanzar una marca, sino de cultivarla. Trabajamos
            contigo para evolucionar y hacer crecer tu marca con el tiempo,
            asegurándonos de que siempre esté alineada con tus objetivos
            comerciales.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WebPages;
