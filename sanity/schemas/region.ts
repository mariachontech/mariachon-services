import { defineField, defineType } from "sanity"
import SelectRegion from "../components/SelectRegion"
import SelectCity from "../components/SelectCity"

export default defineType({
	name: "region",
	title: "Estado y municipio de la republica",
	type: "document",
	fields: [
		defineField({
			name: "region",
			title: "Estado de la republica",
			type: "string",
			components: {
				input: SelectRegion,
			},
		}),
		defineField({
			name: "city",
			title: "Ciudad ó municipio",
			type: "string",
			components: {
				input: SelectCity,
			},
		}),
		defineField({
			name: "cp",
			title: "Codigo postal",
			type: "string",
		}),
	],
})
