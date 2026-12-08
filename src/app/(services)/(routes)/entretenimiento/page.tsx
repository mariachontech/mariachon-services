"use client";
import React, { useState } from "react";
import Hero from "@/components/Hero";
import ModalVideo from "@/components/ModalVideo";
import VideoMuestra from "./components/video-muestra";
import ImpHugo from "./components/Imp-hugo";
import MusicaEnVivo from "./components/musica-vivo";
import MariachonInformes from "./components/mariachon-informes";
import Footer from "@/components/Footer";
import Clientes from "./components/clientes";

type Props = {};

const EntretenimientoPage = (props: Props) => {
  const [visibleVideo, setVisibleVideo] = useState(false);

  return (
    <main className="w-screen  text-center bg-[#010A30] flex flex-col justify-center items-center">
      <Hero />
      <VideoMuestra setVisibleVideo={setVisibleVideo} />
      <ModalVideo visible={visibleVideo} setVisibleVideo={setVisibleVideo} />
      <ImpHugo />
      <MusicaEnVivo />
      <MariachonInformes />
      <Clientes />
      <Footer />
    </main>
  );
};

export default EntretenimientoPage;
