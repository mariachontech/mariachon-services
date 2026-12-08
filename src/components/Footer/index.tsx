"use client";

import React, { useEffect, useState } from "react";
import { SocialIcon } from "react-social-icons";

type Props = {};

const socials = [
  {
    id: 1,
    url: "https://www.facebook.com/mariachonapp",
  },
  {
    id: 2,
    url: "https://www.instagram.com/mariachonapp/",
  },
  {
    id: 3,
    url: "https://www.youtube.com/@Mariachonapp",
  },
  {
    id: 4,
    url: "https://tiktok.com/@mariachonapp",
  },
  {
    id: 5,
    url: "https://github.com/mariachontech",
  },
];

const Footer = (props: Props) => {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full h-fit py-4 bg-white">
      <div className="container mx-auto flex flex-col-reverse justify-end md:flex-row md:justify-between items-center gap-4 md:gap-0 ">
        <div className="  flex flex-col">
          <h3 className="text-[#9A9A9A] text-lg md:text-2xl font-extrabold 	 ">
            Aviso de Privacidad{" "}
          </h3>
          <p className="hidden md:block text-[#9A9A9A] w-[40vw]">
            Derechos reservados{currentYear ? ` ${currentYear}` : ""} Mariachon
          </p>
        </div>
        <div className="w-full text-center md:text-end">
          {socials.map((social) => (
            <SocialIcon
              className="mx-1"
              key={social.id}
              url={social?.url}
              fgColor="gray"
              bgColor="transparent"
              target="_blank"
            />
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
