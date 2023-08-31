import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
	const body = await request.json()
	const { token } = body

	const res = await fetch(
		`https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
		{
			headers: {
				"Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
			},
			method: "POST",
		}
	)

	const captchaValidation = await res.json()

	if (captchaValidation.success) {
		return NextResponse.json(
			{ succes: true },
			{
				status: 200,
			}
		)
	} else {
		throw new NextResponse("Internal error", { status: 500 })
	}
}
