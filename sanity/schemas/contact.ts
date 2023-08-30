import { defineField, defineType } from "sanity"

export default defineType({
	name: "contact",
	title: "Datos contacto",
	type: "document",
	fields: [
		defineField({
			name: "name",
			title: "Name",
			type: "string",
		}),
		defineField({
			name: "tel",
			title: "Teléfono",
			type: "string",
		}),
		defineField({
			name: "email",
			title: "Name",
			type: "string",
		}),
		defineField({
			name: "message",
			title: "Mensaje determinado",
			type: "string",
		}),

		defineField({
			name: "image",
			title: "Image",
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
	],
	preview: {
		select: {
			title: "name",
			media: "image",
		},
	},
})
