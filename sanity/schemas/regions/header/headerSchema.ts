import { defineField, defineType } from "sanity"

export default defineType({
	title: "Header",
	name: "headerData",
	type: "object",
	fields: [
		// defineField({
		// 	title: "Imagen principal",
		// 	name: "img",
		// 	type: "figure",
		// }),
		defineField({
			title: "Formulario",
			name: "form",
			type: "object",
			fields: [
				defineField({
					title: "Titulo",
					name: "title",
					type: "string",
				}),
				defineField({
					title: "Texto de boton",
					name: "button",
					type: "string",
				}),
				defineField({
					title:
						"Cobertura (Opcional, si quiere cambiar el mensaje determinado editar aquí.)",
					name: "cover",
					type: "string",
				}),
			],
		}),
	],
})
