import { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Mariachon",
		short_name: "Mariachon",
		description:
			"Somos una compañía que une la creatividad del entretenimiento, la efectividad del marketing, y la magia de la tecnología para crear experiencias innovadoras para tu empresa.",
		start_url: "/",
		display: "standalone",
		background_color: "#fff",
		theme_color: "#fff",
		icons: [
			{
				src: "/favicon.ico",
				sizes: "any",
				type: "image/x-icon",
			},
		],
	}
}
