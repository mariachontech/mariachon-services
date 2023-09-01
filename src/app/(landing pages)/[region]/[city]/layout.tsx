import React from "react"
import type { Metadata, ResolvingMetadata } from "next"

import { DataPage } from "../../../../../types"

import { client } from "../../../../../sanity/lib/client"
import { urlForImage } from "../../../../../sanity/lib/image"
import { groq } from "next-sanity"

type Props = {
	params: {
		region: string
		city: string
	}
	children: React.ReactNode
}

const queryRegionByRegionAndCity = groq`*[_type == 'page' && region == $regionQ && city == $cityQ]{
  ...,
  contact->,
  author->,
  socialsNet[]->
}`

export async function generateMetadata(
	{ params }: Props,
	parent: ResolvingMetadata
): Promise<Metadata> {
	// read route params
	const { region, city } = params

	// fetch data
	const landingdata: DataPage = (
		await client.fetch(
			queryRegionByRegionAndCity,
			{
				regionQ: region,
				cityQ: city,
			},
			{ cache: "no-store" }
		)
	)[0]

	// optionally access and extend (rather than replace) parent metadata
	const previousImages = (await parent).openGraph?.images || []

	return {
		title: `Mariachon: Mariachis en ${landingdata?.city}, ${landingdata?.region}.`,
		openGraph: {
			title: `Mariachon: Mariachis en ${landingdata?.city}, ${landingdata?.region}.`,
			description:
				"Somos una compañía que une la creatividad del entretenimiento, la efectividad del marketing, y la magia de la tecnología para crear experiencias innovadoras para tu empresa.",
			url: `https://mariachon.com.mx/${landingdata?.region}/${landingdata?.city}`,
			siteName: "Mariachon",
			images: [
				{
					url: landingdata?.mainImage
						? urlForImage(landingdata?.mainImage).url()
						: "/images/Mariachispuebla.png",
					width: 800,
					height: 600,
				},
				{
					url: landingdata?.mainImage
						? urlForImage(landingdata?.mainImage).url()
						: "/images/Mariachispuebla.png",
					width: 1800,
					height: 1600,
					alt: landingdata?.mainImage?.alt || "Mariachon",
				},
				...previousImages,
			],
			locale: "es_MX",
			type: "website",
		},
	}
}

const LadingLayout = ({ params, children }: Props) => {
	return <>{children}</>
}

export default LadingLayout
