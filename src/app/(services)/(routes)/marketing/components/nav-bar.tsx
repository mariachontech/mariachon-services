"use client";
import Image from "next/image";
import React, { useState } from "react";
import { ImageLocal } from "../../../../../../types";
import { urlForImage } from "../../../../../../sanity/lib/image";
import MenuModal from "./menu-modal";

type Props = {
  logo?: ImageLocal;
};

const NavBar = ({ logo }: Props) => {
  const [visible, setVisible] = useState(false);
  console.log("Visible", visible);

  return (
    <div className="absolute top-0 w-screen flex justify-end  items-center pt-4 pr-5">
      <div
        className="relative w-[40px] h-[20px] md:w-[83px] md:h-[36px]  cursor-pointer"
        onClick={() => setVisible(!visible)}
      >
        <Image
          className="object-cover cursor-pointer"
          src={logo?.asset ? urlForImage(logo).url() : "/images/pastelmenu.png"}
          alt={logo?.alt || "Mariachon Company."}
          fill
        />
      </div>
      <MenuModal visible={visible} setVisible={setVisible} />
    </div>
  );
};

export default NavBar;
