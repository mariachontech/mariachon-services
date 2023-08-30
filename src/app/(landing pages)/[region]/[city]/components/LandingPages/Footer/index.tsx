import Link from "next/link"
import React from "react"
import { Author, Contact, Footer } from "../../../../../../../../types"
import { SocialIcon } from "react-social-icons"

type Props = {
	data: Footer
	contact: Contact
	socials?: Author[]
}

const FooterLanding = ({ data, socials, contact }: Props) => {
	const urlWhatsapp = `https://wa.me/52${contact?.tel}/?text=${contact?.message}`
	return (
		<div className="w-full h-[50vh] bg-white flex flex-col justify-end	">
			<div className=" flex justify-center xl:justify-start xl:ml-20 xl:mb-20 items-center mb-8">
				{socials?.map((social) => (
					<SocialIcon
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
					fgColor="gray"
					bgColor="transparent"
					style={{ height: 70, width: 70 }}
					network="whatsapp"
					target="_blank"
				/>
			</div>

			<div>
				<Link href="/avisoprivacidad" passHref>
					<p className="font-serif text-center font-light	 xl:text-right  mb-4 xl:mr-20	text-[11px]	2xl:text-base cursor-pointer">
						{data?.copyright}
					</p>
				</Link>
			</div>
		</div>
	)
}

export default FooterLanding
