import { NextRequest, NextResponse } from "next/server"
import { client } from "../../../../sanity/lib/client"

type LeadPayload = {
	name?: string
	tel?: string
	email?: string
	dateOfEvent?: string
	timeOfEvent?: string
	region?: string
	city?: string
}

export async function POST(request: NextRequest) {
	let parsedBody: unknown

	try {
		parsedBody = await request.json()
	} catch {
		return NextResponse.json({ error: "invalid_json" }, { status: 400 })
	}

	if (
		!parsedBody ||
		typeof parsedBody !== "object" ||
		Array.isArray(parsedBody)
	) {
		return NextResponse.json({ error: "invalid_body" }, { status: 400 })
	}

	const body = parsedBody as LeadPayload
	const name = (body.name ?? "").trim()
	const tel = (body.tel ?? "").trim()
	const email = (body.email ?? "").trim()
	const date = (body.dateOfEvent ?? "").trim()
	const time = (body.timeOfEvent ?? "").trim()
	const region = (body.region ?? "PUE").trim() || "PUE"
	const city = (body.city ?? "Puebla").trim() || "Puebla"

	if (name.length < 2 || tel.length < 10) {
		return NextResponse.json({ error: "invalid_lead" }, { status: 400 })
	}

	const doc = {
		_type: "leadSchema",
		name,
		tel,
		email,
		date,
		time,
		status: ["Prospecto"],
		region,
		city,
	}

	const dedupeConditions = ["tel == $telF"]
	if (email) {
		dedupeConditions.push("email == $emailF")
	}

	try {
		const existing = await client.fetch<{ _id: string } | null>(
			`*[_type == "leadSchema" && (${dedupeConditions.join(
				" || "
			)})][0]{ _id }`,
			{ emailF: email, telF: tel }
		)

		if (!existing?._id) {
			const created = await client.create(doc as any)
			return NextResponse.json(
				{ leadId: created._id, created: true },
				{ status: 201 }
			)
		}

		const note = [
			{
				style: "normal",
				_key: "4880b347ca12",
				markDefs: [],
				children: [
					{
						_key: "206ece9dabe5",
						_type: "span",
						marks: [],
						text: "Prospecto ya habia mandado mensaje...",
					},
				],
				_type: "block",
			},
		]

		await client.patch(existing._id).set({ note }).commit()

		return NextResponse.json(
			{ leadId: existing._id, created: false },
			{ status: 200 }
		)
	} catch (error) {
		console.error(
			"No se pudo guardar el lead:",
			error instanceof Error ? error.message : "unknown error"
		)
		return NextResponse.json(
			{ error: "lead_persist_failed" },
			{ status: 500 }
		)
	}
}
