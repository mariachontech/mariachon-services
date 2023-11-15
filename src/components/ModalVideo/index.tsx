import React, { useEffect, useRef } from "react";
import { VideoSchema } from "../../../types";

type Props = {
  visible: boolean;
  setVisibleVideo: any; // SetStateAction<boolean>
  video?: VideoSchema;
};

const ModalVideo = (props: Props) => {
  const { visible, setVisibleVideo, video } = props;
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleStop = (e: any) => {
    if (e.target.id === "container") {
      setVisibleVideo(false);
      videoRef.current?.pause();
    }
  };

  useEffect(() => {
    if (videoRef.current && visible) {
      videoRef.current.play();
    }
    if (videoRef.current && !visible) {
      videoRef.current.pause();
    }
  }, [visible]);

  return (
    <div
      className={`fixed inset-0 w-screen h-screen bg-black bg-opacity-40 backdrop-blur-2xl z-20  ${
        visible ? "block" : "hidden"
      }`}
    >
      <div
        id="container"
        className={`relative  w-screen h-screen   ${
          visible ? "flex justify-center items-center" : "hidden"
        }`}
        onClick={handleStop}
      >
        <div className="absolute text-white blur-0  z-50">
          <video
            ref={videoRef}
            className="realive w-[320px] h-[240px] md:w-[640px] md:h-[480px]"
            controls
          >
            <source
              key={video?.urlVideo || "2132"}
              src={
                video?.urlVideo ||
                "https://res.cloudinary.com/djh8swesy/video/upload/v1700087379/Mariachon/videos/Internacional_Mariachi_Puebla_y_Mariachi_Alma_Ranchera___Carmentea___Puebla_xoeaja.mp4"
              }
              type="video/mp4"
            />
            <div className="bg-black/50 w-full h-full md:w-[640px] md:h-[480px] z-10"></div>
          </video>
        </div>
      </div>
    </div>
  );
};

export default ModalVideo;
