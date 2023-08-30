import { defineField, defineType } from "sanity"

export default defineType({
	title: "Primera seccion ",
	name: "section01",
	type: "object",
	fields: [
		defineField({
			title: "Texto principal",
			name: "title",
			type: "object",
			fields: [
				defineField({
					title: "Titulo",
					name: "title",
					type: "object",
					fields: [
						defineField({
							name: "textTa",
							type: "string",
						}),
						defineField({
							name: "textTb",
							type: "string",
						}),
						defineField({
							name: "textTc",
							type: "string",
						}),
					],
				}),
				defineField({
					name: "paragraph",
					title: "Parrafo",
					type: "object",
					fields: [
						defineField({
							title: "Parrafo",
							name: "textP",
							type: "string",
						}),
					],
				}),
			],
		}),
	],
})