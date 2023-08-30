import Image from "next/image"
import Link from "next/link"
import { Dispo } from "../../../../../../../../types"
import { urlForImage } from "../../../../../../../../sanity/lib/image"

type Props = {
	data: Dispo
}

const Dispo = ({ data }: Props) => {
	return (
		<div className=" w-full h-[60vh] relative  flex flex-col justify-center items-end	">
			<Image
				className="-z-10 object-cover"
				src={
					data?.mainImage
						? urlForImage(data?.mainImage).url()
						: "/images/Mariachispuebla.png"
				}
				layout="fill"
				alt={data?.mainImage?.alt || "Mariachis Disponibilidad"}
			/>
			<Link href="#formulario" scroll={false}>
				<button
					type="button"
					className="cursor-pointer mr-4 px-8 py-2 xl:py-4 xl:px-12 border-2 hover:bg-white/[.2] text-center text-white hover:text-white/[0.9] rounded-full  xl:text-2xl lg:mr-40	2xl:text-4xl 2xl:border-8 2xl:px-36 2xl:py-6
				z-10"
				>
					{data?.button}
				</button>
			</Link>
		</div>
	)
}

export default Dispo
