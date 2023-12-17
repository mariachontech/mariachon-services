"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

type Props = {
  visible: boolean;
  setVisible: any; // SetStateAction<boolean>
};

const menuItems = [
  {
    id: 1,
    name: "Entretenimiento",
    url: "/entretenimiento",
  },
  {
    id: 2,
    name: "Mariachis",
    url: "/entretenimiento/mariachis",
  },
  {
    id: 3,
    name: "Marketing",
    url: "/marketing",
  },
  {
    id: 4,
    name: "Tecnologías",
    url: "/#diseño-web",
  },
];

const MenuModal = ({ visible, setVisible }: Props) => {
  const handleStop = (e: any) => {
    if (e.target.id === "container") {
      setVisible(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 w-screen h-screen bg-black bg-opacity-30 backdrop-blur-sm z-20  ${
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
        <motion.div
          initial={{
            x: -500,
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            x: 0,
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1.5,
          }}
          className="absolute w-11/12 h-5/6 bg-mariachon_blue text-white blur-0  z-50 flex flex-col justify-center items-center gap-4"
        >
          <div
            className="absolute top-0 right-3 text-2xl cursor-pointer"
            onClick={() => setVisible(false)}
          >
            x
          </div>

          {menuItems.map((menu) => (
            <Link
              key={menu.id}
              href={menu.url}
              className="text-center"
              onClick={() => setVisible(false)}
            >
              <p className="text-lg md:text-xl font-bold uppercase text-white pb-2 tracking-[10px] md:tracking-[15px]">
                {menu.name}
              </p>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MenuModal;
