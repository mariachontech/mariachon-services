import Link from "next/link";
import React from "react";
import { Author, Contact, Footer } from "../../../../../../../../types";
import { SocialIcon } from "react-social-icons";

type Props = {
  data: Footer;
  contact: Contact;
  socials?: Author[];
  region?: string;
  city?: string;
};

const FooterLanding = ({ data, socials, contact, region, city }: Props) => {
  const urlWhatsapp = contact?.message
    ? `https://wa.me/52${contact?.tel}/?text=${contact?.message}`
    : `https://wa.me/52${contact?.tel}/?text=Informes de sus servicios de la ciudad ${city}, ${region}`;
  const currentYear = new Date().getFullYear();
  const copyrightText = data?.copyright?.replace(
    /\b(19|20)\d{2}\b/,
    String(currentYear)
  );
  return (
    <div className="w-full h-[50vh] bg-white flex flex-col justify-end	">
      <div className=" flex justify-center xl:justify-start xl:ml-20 xl:mb-20 items-center mb-8">
        {socials?.map((social) => (
          <SocialIcon
            className="mr-1 "
            key={social?._id}
            url={social?.urlSocial}
            fgColor="gray"
            bgColor="transparent"
            style={{ height: 70, width: 70 }}
            network=""
            target="_blank"
          />
        ))}
        <SocialIcon
          url={urlWhatsapp || ""}
          bgColor="transparent"
          fgColor="gray"
          style={{ height: 70, width: 70 }}
          network="whatsapp"
          target="_blank"
        />
      </div>

      <div>
        <Link href="/avisoprivacidad" passHref>
          <p className="font-serif text-center font-light	 xl:text-right  mb-4 xl:mr-20	text-[11px]	2xl:text-base cursor-pointer">
            {copyrightText}
          </p>
        </Link>
      </div>
    </div>
  );
};

export default FooterLanding;
