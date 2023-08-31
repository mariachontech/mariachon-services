"use server"

export async function verifyCaptcha(token: string | null) {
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
		return "success!"
	} else {
		throw new Error("Failed Captcha")
	}
}
