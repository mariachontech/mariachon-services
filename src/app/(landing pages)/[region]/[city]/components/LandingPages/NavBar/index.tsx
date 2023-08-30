import Image from "next/image"
import { ImageLocal } from "../../../../../../../../types"
import { urlForImage } from "../../../../../../../../sanity/lib/image"

type Props = {
	logo: ImageLocal
}

const Navbar = ({ logo }: Props) => {
	return (
		<div
			className={`flex justify-center  w-full h-24   sm:justify-start sm:pl-5 z-10 bg-white/[0.15] 	`}
		>
			<div className="pl-0 mt-2 sm:mt-1 pt-[1px] ">
				<Image
					src={logo?.asset ? urlForImage(logo).url() : "/images/mariachon.png"}
					alt={logo?.alt || "Mariachon Company."}
					layout="fixed"
					width={183}
					height={80}
				/>
			</div>
		</div>
	)
}

export default Navbar
