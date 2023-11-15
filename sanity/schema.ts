import { type SchemaTypeDefinition } from "sanity";

import blockContent from "./schemas/blockContent";
import page from "./schemas/page";
import author from "./schemas/author";
import headerSchema from "./schemas/regions/header/headerSchema";
import section01Schema from "./schemas/regions/seccion01/section01Schema";
import section02Schema from "./schemas/regions/seccion02/section02Schema";
import dispoSchema from "./schemas/regions/dispo/dispoSchema";
import footerSchema from "./schemas/regions/footer/footerSchema";
import SEOSchema from "./schemas/regions/SEO/SEOSchema";
import contact from "./schemas/contact";
import socials from "./schemas/socials";
import lead from "./schemas/lead";
import HomePage from "./schemas/HomePage";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    headerSchema,
    section01Schema,
    section02Schema,
    dispoSchema,
    footerSchema,
    SEOSchema,
    socials,
    contact,
    HomePage,
    page,
    author,
    lead,
    blockContent,
  ],
};
