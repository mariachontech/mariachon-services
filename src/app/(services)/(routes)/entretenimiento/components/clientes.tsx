import { roboto } from "@/lib/fonts";
import Image from "next/image";
import React from "react";

type Props = {};

const Clientes = (props: Props) => {
  return (
    <div className="bg-[#F4F4F4] w-screen h-[40vh] flex flex-col justify-center items-center gap-10">
      <h3 className={`text-[#960909] text-4xl font-light ${roboto.className} `}>
        Clientes
      </h3>
      <div className="flex justify-evenly items-center gap-3 md:gap-40 overflow-auto ">
        <Image
          src={"/images/avanti.png"}
          alt="avanti"
          width={100}
          height={100}
        />
        <Image src={"/images/jobs.png"} alt="avanti" width={100} height={100} />
        <Image
          src={"/images/colibri.png"}
          alt="avanti"
          width={100}
          height={100}
        />
        <Image
          src={"/images/lattice.png"}
          alt="avanti"
          width={100}
          height={100}
        />
      </div>
    </div>
  );
};

export default Clientes;
