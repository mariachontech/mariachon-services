import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
	const secret = process.env.RECAPTCHA_SECRET_KEY

	if (!secret) {
		console.error(
			"Falta la variable de entorno RECAPTCHA_SECRET_KEY para validar el captcha."
		)
		return NextResponse.json(
			{ success: false, error: "captcha_not_configured" },
			{ status: 500 }
		)
	}

	let parsedBody: unknown

	try {
		parsedBody = await request.json()
	} catch {
		return NextResponse.json(
			{ success: false, error: "invalid_json" },
			{ status: 400 }
		)
	}

	const token = (parsedBody as { token?: unknown } | null)?.token

	if (typeof token !== "string" || token.length === 0) {
		return NextResponse.json(
			{ success: false, error: "missing_token" },
			{ status: 400 }
		)
	}

	try {
		const res = await fetch(
			"https://www.google.com/recaptcha/api/siteverify",
			{
				headers: {
					"Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
				},
				method: "POST",
				body: new URLSearchParams({
					secret,
					response: token,
				}),
			}
		)

		const captchaValidation = await res.json()

		if (captchaValidation?.success) {
			return NextResponse.json({ success: true }, { status: 200 })
		}

		return NextResponse.json(
			{ success: false, error: "captcha_failed" },
			{ status: 400 }
		)
	} catch (error) {
		console.error(
			"Recaptcha verification error:",
			error instanceof Error ? error.message : "unknown error"
		)
		return NextResponse.json(
			{ success: false, error: "captcha_verification_failed" },
			{ status: 502 }
		)
	}
}
