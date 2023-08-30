import { defineField, defineType } from "sanity"

export default defineType({
	title: "Header",
	name: "dispo",
	type: "object",
	fields: [
		defineField({
			name: "mainImage",
			title: "Imagen Principal",
			type: "image",
			options: {
				hotspot: true,
			},
			fields: [
				{
					name: "alt",
					type: "string",
					title: "Alternative Text",
				},
			],
		}),
		defineField({
			title: "Texto en boton",
			name: "button",
			type: "string",
		}),
	],
})
