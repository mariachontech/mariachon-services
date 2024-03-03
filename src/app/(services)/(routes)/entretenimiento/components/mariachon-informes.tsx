import ButtonCTO from "@/components/ButtonCTO";
import React from "react";

type Props = {};

const MariachonInformes = (props: Props) => {
  const urlWhatsapp = `https://wa.me/522224617225/?text=Informes de sus servicios`;

  return (
    <div className="w-screen h-screen md:h-[60vh] flex flex-col justify-center items-center gap-20">
      <div className="flex flex-col md:flex-row justify-around items-center gap-10  ">
        <p className="text-white text-lg px-6 md:px-20 ">
          <strong className="font-extrabold">
            Eventos en restaurantes, hoteles, centro comerciales, empresas:
          </strong>{" "}
          Impresiona a tus clientes y empleados con un toque de autenticidad.
          Ofrecemos servicios de entretenimiento para empresas que buscan dejar
          una impresión duradera.
        </p>
        <p className="text-white text-lg px-6 md:px-20 ">
          En Mariachon Entretenimiento, creemos en la pasión y la autenticidad.
          Mariachis en vivo están listos para hacer un evento inolvidable.
          ¡Contáctanos hoy mismo y déjanos llevar la magia de México a tu
          próxima celebración!
        </p>
      </div>

      <a href={urlWhatsapp} target="_blank">
        <ButtonCTO text="Más informes" onClick={() => {}} />
      </a>
    </div>
  );
};

export default MariachonInformes;
