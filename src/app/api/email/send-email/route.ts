import sgMail from "@sendgrid/mail"
import { NextRequest, NextResponse } from "next/server"

const apiKey =
	process.env.SENDGRID_API_KEY ?? process.env.NEXT_PUBLIC_API_KEY_SENDING_GRID
const templateId =
	process.env.SENDGRID_TEMPLATE_ID ?? process.env.NEXT_PUBLIC_TEMPLETE_ID_EMAIL

if (apiKey) {
	sgMail.setApiKey(apiKey)
}

export async function POST(request: NextRequest) {
	if (!apiKey || !templateId) {
		console.error(
			"Faltan variables de entorno de SendGrid (SENDGRID_API_KEY / SENDGRID_TEMPLATE_ID)."
		)
		return NextResponse.json(
			{ message: "Servicio de correo no configurado." },
			{ status: 500 }
		)
	}

	let parsedBody: unknown

	try {
		parsedBody = await request.json()
	} catch {
		return NextResponse.json(
			{ message: "Solicitud inválida." },
			{ status: 400 }
		)
	}

	if (
		!parsedBody ||
		typeof parsedBody !== "object" ||
		Array.isArray(parsedBody)
	) {
		return NextResponse.json(
			{ message: "Solicitud inválida." },
			{ status: 400 }
		)
	}

	const dataSend = parsedBody as Record<string, unknown>
	const email =
		typeof dataSend.email === "string" ? dataSend.email.trim() : ""

	const emailToSend = email
		? ["mariachonapp@gmail.com", email]
		: ["mariachonapp@gmail.com"]

	const msg = {
		to: emailToSend,
		from: " Mariachon - informes <informes@mariachon.com>",
		html: "hola",
		templateId,
		dynamic_template_data: dataSend,
	}

	try {
		await sgMail.sendMultiple(msg)

		return NextResponse.json(
			{
				message: `La información ha sido enviada al correo indicado de forma exitosa, gracias...`,
			},
			{ status: 200 }
		)
	} catch (error) {
		console.error(
			"SendGrid error:",
			error instanceof Error ? error.message : "unknown error"
		)
		return NextResponse.json(
			{ message: "No se pudo enviar el correo." },
			{ status: 500 }
		)
	}
}
