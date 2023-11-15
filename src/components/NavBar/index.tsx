import Image from "next/image";
import React from "react";
import { ImageLocal } from "../../../types";
import { urlForImage } from "../../../sanity/lib/image";

type Props = {
  logo?: ImageLocal;
};

const NavBar = ({ logo }: Props) => {
  return (
    <div className="w-screen flex justify-end  items-center mt-4 pr-5">
      <div className="relative w-[40px] h-[20px] md:w-[83px] md:h-[36px] ">
        <Image
          className="object-cover cursor-pointer"
          src={logo?.asset ? urlForImage(logo).url() : "/images/pastelmenu.png"}
          alt={logo?.alt || "Mariachon Company."}
          fill
        />
      </div>
    </div>
  );
};

export default NavBar;
