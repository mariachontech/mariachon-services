import React from "react";
import HeroMarketing from "./components/hero-marketing";
import { comfortaa } from "@/lib/fonts";
import Image from "next/image";
import Footer from "@/components/Footer";
import ButtonCTO from "@/components/ButtonCTO";

type Props = {};

const MariketingPage = (props: Props) => {
  return (
    <>
      <HeroMarketing />
      <section className="w-full h-[60vh] md:h-[40vh] bg-mariachon_blue flex items-center justify-center">
        <h2
          className={`${comfortaa.style} text-xl text-white tracking-widest text-center md:text-start px-4 md:px-0`}
        >
          No solo construimos marcas; construimos experiencias memorables que
          resuenan con tu audiencia.
        </h2>
      </section>

      <section className="w-full h-screen flex flex-col md:flex-row items-center justify-evenly bg-mariachon_blue_light ">
        <div className="flex flex-col items-center justify-center w-11/12 md:w-1/2 h-1/2 md:h-screen gap-10 md:gap-14">
          <div className="relative w-[100px] h-[100px] md:w-[300px] md:h-[300px]  ">
            <Image src="/images/marketing/brain.png" alt="brain" fill />
          </div>
          <h3
            className={`text-5xl md:text-7xl w-10/12 md:w-1/2  text-white text-start tracking-[14px] ${comfortaa.style} `}
          >
            Nuestra <br /> Filosofía
          </h3>
        </div>
        <div className="w-11/12 md:w-1/3  h-1/2 md:h-screen flex justify-center item-center ">
          <p className="text-sm md:text-lg  text-white  tracking-widest ">
            En el corazón de todo lo que hacemos está la creencia de que una
            marca poderosa va más allá de un logotipo atractivo. Es la suma de
            una estrategia cuidadosamente diseñada, una narrativa cautivadora y
            una ejecución impecable. Trabajamos incansablemente para comprender
            la esencia única de tu marca y traducirla en una experiencia que
            conecte con tu público objetivo de manera auténtica.
          </p>
        </div>
      </section>
      <section className="relative w-full h-screen ">
        <div className=" h-[90%] w-full bg-mariachon_orange flex justify-end items-start py-12">
          <div className="w-2/3 flex items-center justify-start  ">
            <div className=" h-full w-3/5  flex items-center justify-center">
              <h3
                className={`text-[90px] text-center  text-white ${comfortaa.style} `}
              >
                Páginas web
              </h3>
            </div>
            <div className="h-full w-2/5 flex flex-col items-center justify-center gap-12">
              <Image
                src={"/images/marketing/light.png"}
                alt="light"
                width={80}
                height={80}
              />
              <Image
                src={"/images/marketing/pencil.png"}
                alt="light"
                width={80}
                height={80}
              />
              <Image
                src={"/images/marketing/arrow.png"}
                alt="light"
                width={80}
                height={80}
              />
            </div>
          </div>
        </div>
        <div className="h-[10%] w-full " />

        <div className="absolute w-screen bottom-0 h-[40%] bg- z-40 grid grid-cols-3 gap-2  text-white">
          <div className="bg-mariachon_blue flex flex-col items-center justify-center gap-4">
            <h4 className="text-2xl font-bold">Estrategia de Marca</h4>
            <p className="w-9/12 ">
              Diseñamos estrategias de marca que van más allá de los límites
              convencionales. Desde la investigación exhaustiva hasta la
              definición de la voz de la marca, estamos comprometidos a
              posicionar tu marca en la mente de tus clientes.
            </p>
          </div>
          <div className="bg-mariachon_blue flex flex-col items-center justify-center gap-4">
            <h4 className="text-2xl font-bold"> Creación de Marca</h4>
            <p className="w-9/12 ">
              Convierte tu visión en realidad con nuestro equipo de diseñadores
              creativos. Desarrollamos identidades visuales impactantes que
              cuentan la historia de tu marca de una manera única y memorable.{" "}
            </p>
          </div>
          <div className="bg-mariachon_blue flex flex-col items-center justify-center gap-4">
            <h4 className="text-2xl font-bold"> Desarrollo de Marca</h4>
            <p className="w-9/12 ">
              No se trata solo de lanzar una marca, sino de cultivarla.
              Trabajamos contigo para evolucionar y hacer crecer tu marca con el
              tiempo, asegurándonos de que siempre esté alineada con tus
              objetivos comerciales.
            </p>
          </div>
        </div>
      </section>

      <section className="w-screen h-screen bg-mariachon_blue grid grid-cols-2 gap-2">
        <div className="flex justify-center items-center col-span-1">
          <h5 className={`${comfortaa.style} text-[63px] text-white`}>
            Da el Próximo Paso
          </h5>
        </div>
        <div className="flex flex-col justify-center items-start gap-12 col-span-1">
          <p className="text-white text-xl w-[70%] ">
            Tu marca es única. Hagamos que se destaque. Desde la estrategia
            inicial hasta la ejecución final, en Mariachon Marketing, estamos
            comprometidos a llevar tu marca al siguiente nivel.
          </p>
          <p className="text-white w-[70%] ">
            ¡Contáctanos hoy para comenzar el viaje hacia una marca más fuerte y
            memorable!
          </p>
          <div className="w-[70%] flex justify-center ">
            <a href="tel:+522225633904" target="_blank">
              <ButtonCTO text="Informes" onClick={() => {}} />
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default MariketingPage;
