import { createClient } from "next-sanity"

import { apiVersion, dataset, projectId, useCdn } from "../env"

// This client is only meant to be imported from server code (Server
// Components, Route Handlers). The write token must never reach the browser.
const token =
	process.env.SANITY_API_TOKEN ?? process.env.NEXT_PUBLIC_SANITY_TOKEN

export const client = createClient({
	apiVersion,
	dataset,
	projectId,
	useCdn,
	...(token ? { token } : {}),
})
