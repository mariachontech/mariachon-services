import React from "react";
import HeadMariachis from "./components/head-mariachis";
import InformeMariachis from "./components/informe-mariachis";
import Footer from "@/components/Footer";
import PreciosTransparentes from "./components/precios-transparentes";
import { roboto } from "@/lib/fonts";

type Props = {};

const mariachis = (props: Props) => {
  return (
    <main>
      <HeadMariachis />
      <InformeMariachis />
      <div className=" w-screen h-screen md:h-[80vh] flex flex-col justify-center items-center">
        <div className="h-32 md:h-48 flex justify-center items-center">
          <h3
            className={`text-black text-2xl md:text-4xl font-bold ${roboto.className}`}
          >
            Nuestros Grupos de Mariachis
          </h3>
        </div>
        <div className="flex flex-col  md:flex-row justify-around items-center gap-1 md-gap-2 flex-grow">
          <div className="h-full bg-[#010A30] flex flex-col justify-center items-center">
            <p className="bg-[#010A30] text-white text-base md:text-lg  px-10 py-auto text-center">
              <strong> Calidad Inigualable:</strong> Trabajamos con los mejores
              mariachis de la región, garantizando un desempeño musical
              excepcional que deleitará a tus invitados y dejará una impresión
              duradera.
            </p>
          </div>
          <div className="h-full bg-[#010A30] flex flex-col justify-center items-center">
            <p className="bg-[#010A30] text-white text-base md:text-lg  px-10 py-auto text-center">
              <strong>Tamaños Flexibles:</strong> Ya sea que prefieras un
              mariachi íntimo o un gran conjunto con un sonido impactante,
              tenemos grupos de diferentes tamaños para que elijas el que mejor
              se adapte a tu evento.
            </p>
          </div>
          <div className="h-full bg-[#010A30] flex flex-col justify-center items-center">
            <p className="bg-[#010A30] text-white text-base md:text-lg  px-10 py-auto text-center">
              <strong> Imagen Profesional:</strong> Nuestros mariachis no solo
              suenan bien, sino que también se ven bien. Con atuendos
              tradicionales y una presentación impecable, añaden un toque
              auténtico y elegante a tu celebración.
            </p>
          </div>
        </div>
      </div>
      <PreciosTransparentes />
      <Footer />
    </main>
  );
};

export default mariachis;
