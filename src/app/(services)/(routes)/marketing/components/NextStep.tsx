import ButtonCTO from "@/components/ButtonCTO";
import { comfortaa } from "@/lib/fonts";
import React from "react";

type Props = {};

const NextStep = (props: Props) => {
  const whatsappMarketing = `https://wa.me/522225633904/?text=!Hola!, me interesan sus servicios sobre marketing`;
  return (
    <section className="w-screen h-screen bg-mariachon_blue grid grid-cols-1 md:grid-cols-2 gap-2">
      <div className="flex justify-center items-center col-span-1">
        <h5
          className={`${comfortaa.className} text-[34px] md:text-[63px]  text-white`}
        >
          Da el Próximo Paso
        </h5>
      </div>
      <div className="flex flex-col justify-center items-start gap-12 col-span-1">
        <p className="text-white text-lg md:text-xl w-screen px-8 md:w-[70%] ">
          Tu marca es única. Hagamos que se destaque. Desde la estrategia
          inicial hasta la ejecución final, en Mariachon Marketing, estamos
          comprometidos a llevar tu marca al siguiente nivel.
        </p>
        <p className="text-white text-lg md:text-xl  w-screen px-8 md:w-[70%] ">
          ¡Contáctanos hoy para comenzar el viaje hacia una marca más fuerte y
          memorable!
        </p>
        <div className="w-[70%] flex justify-center ">
          <a href={whatsappMarketing} target="_blank">
            <ButtonCTO text="Informes" onClick={() => {}} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default NextStep;
