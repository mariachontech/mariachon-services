import { defineField, defineType } from "sanity"

export default defineType({
	title: "Footer",
	name: "footer",
	type: "object",
	fields: [
		defineField({
			title: "Copyright",
			name: "copyright",
			type: "string",
		}),
		defineField({
			title: "Url copyright",
			name: "url_copyright",
			type: "url",
		}),
	],
})
