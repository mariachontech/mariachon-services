import sgMail from "@sendgrid/mail"
import { NextRequest, NextResponse } from "next/server"

sgMail.setApiKey(process.env.NEXT_PUBLIC_API_KEY_SENDING_GRID as string)

export async function POST(request: NextRequest) {
	const dataSend = await request.json()

	console.log("hola", dataSend, process.env.NEXT_PUBLIC_API_KEY_SENDING_GRID)

	const templateEmail = process.env.NEXT_PUBLIC_TEMPLETE_ID_EMAIL

	let emailToSend =
		dataSend.email === ""
			? ["mariachonapp@gmail.com"]
			: ["mariachonapp@gmail.com", dataSend.email]

	const msg = {
		to: emailToSend, // Change to your recipient
		from: " Mariachon - informes <informes@mariachon.com>", // Change to your verified sender
		// subject: dataSend.subjectDina,
		html: "hola",
		templateId: templateEmail,
		dynamic_template_data: dataSend,
	}

	try {
		const data = await sgMail.sendMultiple(msg)

		console.log("Data: ", data)

		if (data) {
			return NextResponse.json(
				{
					message: `La información ha sido enviada al correo indicado de forma exitoza, gracias...`,
				},
				{ status: 200 }
			)
		}
	} catch (error) {
		console.log(error)
		return new NextResponse("Internal error", { status: 500 })
	}
}

// const newLead = (req, res) => {
// 	if (req.method !== "POST") {
// 		return res.status(400).json({ error: "Method not allowed" })
// 	}

// 	/// .toLocaleString('mx')

// 	const dataSend = req.body
// 	const templateEmail = process.env.TEMPLETE_ID_EMAIL

// 	let emailToSend =
// 		req.body.email === ""
// 			? ["informes@mariachon.com"]
// 			: ["informes@mariachon.com", req.body.email]

// 	if (req.method === "POST") {
// 		const msg = {
// 			to: emailToSend, // Change to your recipient
// 			from: " Mariachon - informes <informes@mariachon.com>", // Change to your verified sender
// 			// subject: dataSend.subjectDina,
// 			html: "hola",
// 			templateId: templateEmail,
// 			dynamic_template_data: dataSend,
// 		}

// 		sgMail
// 			.sendMultiple(msg)
// 			.then((dat) =>
// 				res.status(200).json({
// 					message: `La información ha sido enviada al correo indicado de forma exitoza, gracias...`,
// 					dat,
// 				})
// 			)
// 			.catch((error) => res.status(400).json(error))
// 	}
// }
