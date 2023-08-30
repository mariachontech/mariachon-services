import { defineField, defineType } from "sanity"

export default defineType({
	name: "leadSchema",
	title: "Lead",
	type: "document",
	fields: [
		defineField({
			name: "name",
			title: "Nombre",
			type: "string",
		}),
		defineField({
			name: "tel",
			title: "Telefono",
			type: "string",
		}),
		defineField({
			name: "email",
			title: "Correo electrónico",
			type: "string",
		}),
		defineField({
			name: "region",
			title: "Estado",
			type: "string",
		}),
		defineField({
			name: "city",
			title: "Ciudad",
			type: "string",
		}),
		defineField({
			name: "time",
			title: "hora  Evento",
			type: "string",
		}),
		defineField({
			name: "date",
			title: "Fecha  Evento",
			type: "string",
		}),
		defineField({
			title: "Etapa de cliente:",
			name: "status",
			type: "array",
			of: [{ type: "string" }],
			options: {
				list: [
					{ title: "Prospecto", value: "Prospecto" },
					{ title: "Seguimiento", value: "Seguimiento" },
					{ title: "Cliente", value: "Cliente" },
				],
			},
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
		defineField({
			name: "note",
			title: "Notas",
			type: "array",
			of: [
				{
					title: "Block",
					type: "block",
					styles: [{ title: "Normal", value: "normal" }],
					lists: [],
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
