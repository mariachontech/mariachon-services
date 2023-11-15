import { defineArrayMember, defineField, defineType } from "sanity"
import SelectRegion from "../components/SelectRegion"
import SelectCity from "../components/SelectCity"

export default defineType({
	name: "page",
	title: "Paginas de inicio",
	type: "document",
	fields: [
		defineField({
			name: "region",
			title: "Estado de la republica",
			type: "string",
			components: {
				input: SelectRegion,
			},
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: "city",
			title: "Ciudad ó municipio",
			type: "string",
			components: {
				input: SelectCity,
			},
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: "slug",
			title: "Slug",
			type: "slug",
			options: {
				source: "city",
				maxLength: 96,
				slugify: (input) =>
					input
						.toLowerCase()
						//Remove spaces
						.replace(/\s+/g, "-")
						//Remove special characters
						.replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, ""),
			},
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: "logoLocal",
			title: "Logo",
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
			name: "mainImage",
			title: "Main image",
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
			name: "header",
			title: "Header",
			type: "headerData",
		}),
		defineField({
			name: "secion1",
			title: "Primera Sección",
			type: "section01",
		}),
		defineField({
			name: "secion2",
			title: "Segunda Sección",
			type: "section02",
		}),
		defineField({
			name: "dispo",
			title: "Disponibilidad",
			type: "dispo",
		}),
		defineField({
			name: "footer",
			title: "Footer",
			type: "footer",
		}),
		// defineField({
		// 	name: "socials",
		// 	title: "Redes Sociales",
		// 	type: "array",
		// 	of: [
		// 		defineArrayMember({
		// 			title: "Url",
		// 			type: "url",
		// 		}),
		// 	],
		// }),
		defineField({
			name: "socialsNet",
			title: "Redes Sociales",
			type: "array",
			of: [
				defineArrayMember({
					title: "socials",
					type: "reference",
					to: { type: "socialsSchema" },
				}),
			],
		}),
		defineField({
			name: "contact",
			title: "Contacto",
			type: "reference",
			to: { type: "contact" },
		}),
		defineField({
			name: "author",
			title: "Author",
			type: "reference",
			to: { type: "author" },
		}),

		// defineField({
		// 	name: "body",
		// 	title: "Body",
		// 	type: "blockContent",
		// }),
		defineField({
			name: "publishedAt",
			title: "Published at",
			type: "datetime",
		}),
	],

	preview: {
		select: {
			title: "region",
			city: "city",
			author: "author.name",
			media: "mainImage",
		},
		prepare(selection) {
			const { author, city, title } = selection
			return {
				...selection,
				title: city + ", " + title,
				subtitle: author && `by ${author}`,
			}
		},
	},
})
