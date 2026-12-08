import { groq } from "next-sanity";
import React from "react";
import { client } from "../../../../../../sanity/lib/client";
import { DataPage } from "../../../../../../types";
import Header from "../components/LandingPages/Header";
import Navbar from "../components/LandingPages/NavBar";
import Section01 from "../components/LandingPages/Section01";
import Section02 from "../components/LandingPages/Section02";
import Dispo from "../components/LandingPages/Dispo";
import FooterLanding from "../components/LandingPages/Footer";
import { LandingForm } from "../components/landing-form";
import { urlForImage } from "../../../../../../sanity/lib/image";

import { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: {
    region: string;
    city: string;
  };
};

export const dynamicParams = true;

const queryRegion = groq`*[_type == 'page' ]{
    _id,
    region,
    city
}`;

const queryRegionByRegionAndCity = groq`*[_type == 'page' && region == $regionQ && city == $cityQ]{
  ...,
  contact->,
  author->,
  socialsNet[]->
}`;

export async function generateStaticParams() {
  const ragionCity = await client.fetch(queryRegion);

  return ragionCity.map((rc: { region: string; city: string }) => ({
    region: rc.region,
    city: rc.city,
  }));
}

const getPageByRegionAndCity = async (region: string, city: string) => {
  return await client.fetch(
    queryRegionByRegionAndCity,
    {
      regionQ: region,
      cityQ: city,
    },
    { cache: "no-store" }
  );
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const { region, city } = params;

  // fetch data
  const landingdataArray: DataPage[] = await getPageByRegionAndCity(
    region,
    city
  );
  const landingdata = landingdataArray[0];

  if (!landingdata) {
    notFound();
  }

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `Mariachon: Mariachis en ${landingdata?.city}, ${landingdata?.region}.`,
    openGraph: {
      title: `Mariachon: Mariachis en ${landingdata?.city}, ${landingdata?.region}.`,
      description:
        "Mariachon es una empresa de mariachis que busca la mejor forma de hacerle la vida de sus clientes, en el mejor momento",
      url: `https://mariachon.com.mx/${region}/${city}`,
      images: [
        {
          url: landingdata?.mainImage?.asset
            ? urlForImage(landingdata?.mainImage).url()
            : "/images/Mariachispuebla.png",
          width: 800,
          height: 600,
        },
        {
          url: landingdata?.mainImage?.asset
            ? urlForImage(landingdata?.mainImage).url()
            : "/images/Mariachispuebla.png",
          width: 1800,
          height: 1600,
          alt: "Mariachon",
        },

        ...previousImages,
      ],
    },
  };
}

const page = async ({ params: { region, city } }: Props) => {
  const data: DataPage[] = await getPageByRegionAndCity(region, city);

  if (!data || data.length === 0) {
    notFound();
  }

  const {
    header,
    mainImage,
    logoLocal,
    secion1,
    secion2,
    dispo,
    footer,
    contact,
    socialsNet,
  } = data[0];

  return (
    <>
      <Header data={header} mainImage={mainImage}>
        <Navbar logo={logoLocal} />
        <div className="w-full flex flex-row relative grow  justify-end items-end ">
          <div className="md:w-1/2 hidden"></div>
          <div className="md:w-1/2 w-full  md:py-10 md:px-20 py-2 px-1 ">
            <LandingForm
              data={header}
              region={region}
              city={city}
              contact={contact}
            />
          </div>
        </div>
      </Header>
      <Section01 data={secion1} />
      <Section02 data={secion2} />
      <Dispo data={dispo} />
      <FooterLanding
        data={footer}
        socials={socialsNet}
        contact={contact}
        region={region}
        city={city}
      />
    </>
  );
};

export default page;
