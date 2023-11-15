import Image from "next/image";
import React from "react";

type Props = {
  setVisibleVideo: any;
};

const VideoMuestra = ({ setVisibleVideo }: Props) => {
  return (
    <div className="relative flex flex-col justify-around items-center w-screen h-screen bg-black">
      <Image
        className="object-contain md:object-cover"
        src={"/images/Mariachon-Video.png"}
        alt="video"
        fill
      />
      <h2 className="text-white text-4xl z-10">Mariachis en Vivo</h2>
      <Image
        className="z-10"
        src={"/images/Polygon.png"}
        alt="play"
        width={50}
        height={50}
        onClick={() => setVisibleVideo(true)}
      />
      <p className="text-white text-lg w-10/12 z-10">
        ¡Músicos perfectos para ti! Ofrecemos música de mariachi en vivo que
        transformará tu noche en un aunténtico festín de emociones
      </p>
    </div>
  );
};

export default VideoMuestra;
