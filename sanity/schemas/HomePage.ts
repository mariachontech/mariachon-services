import { defineArrayMember, defineField, defineType } from "sanity";
import SelectRegion from "../components/SelectRegion";
import SelectCity from "../components/SelectCity";

export default defineType({
  name: "homepage",
  title: "Pagina Home",
  type: "document",
  fields: [
    defineField({
      type: "cloudinary.asset",
      name: "video",
      description: "Este documento viene de cloudinary",
    }),

  
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: { type: "author" },
    }),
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
      const { author, city, title } = selection;
      return {
        ...selection,
        title: city + ", " + title,
        subtitle: author && `by ${author}`,
      };
    },
  },
});
