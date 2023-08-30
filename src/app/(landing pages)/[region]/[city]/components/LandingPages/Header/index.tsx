import Image from "next/image"
import React from "react"
import { urlForImage } from "../../../../../../../../sanity/lib/image"
import { Header, ImageLocal } from "../../../../../../../../types"

//width={1920} height={1080}

type Props = {
	data: Header
	mainImage: ImageLocal
	children: React.ReactNode
}
const Header = ({ data, mainImage, children }: Props) => {
	return (
		<div
			id="formulario"
			className="  flex flex-col
			 relative 	h-[100vh] bg-slate-900/40 "
		>
			<Image
				className="-z-30 object-cover object-[90%] md:object-cover"
				src={
					mainImage?.asset
						? urlForImage(mainImage).url()
						: "/images/Mariachispuebla.png"
				}
				alt={mainImage?.alt || "Mariachon Company."}
				fill
			/>
			{children}
		</div>
	)
}

export default Header
