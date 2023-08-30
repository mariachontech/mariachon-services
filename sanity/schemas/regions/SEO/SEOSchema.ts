import { defineField, defineType } from "sanity"

export default defineType({
	title: "SEO",
	name: "seoData",
	type: "object",
	fields: [
		defineField({
			title: "SEO Description",
			name: "description",
			type: "string",
		}),
		defineField({
			title: "SEO og_description",
			name: "og_description",
			type: "string",
		}),
		defineField({
			title: "SEO keywords",
			name: "keywords",
			type: "string",
		}),
	],
})
