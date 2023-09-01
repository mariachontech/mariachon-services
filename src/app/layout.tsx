import "./globals.css"
import { ToasterProvider } from "@/providers/toast-provider"

export const metadata = {
	title: "Mariachon",
	description:
		"Somos una compañía que une la creatividad del entretenimiento, la efectividad del marketing, y la magia de la tecnología para crear experiencias innovadoras para tu empresa.",
	generator: "Next.js",
	applicationName: "Mariachon.com.mx",
	referrer: "origin-when-cross-origin",
	keywords: ["Entretenimiento", "Marketing", "Tecnología", "Mariachis"],
	authors: [{ name: "Joss" }, { name: "Fer", url: "https://mariachon.com.mx" }],
	colorScheme: "dark",
	creator: "Mariachon",
	publisher: "Mariachon",
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	openGraph: {
		title: "Mariachon",
		description:
			"Somos una compañía que une la creatividad del entretenimiento, la efectividad del marketing, y la magia de la tecnología para crear experiencias innovadoras para tu empresa.",
		url: "https://mariachon.com.mx",
		siteName: "Mariachon",
		images: [
			{
				url: "/images/Mariachispuebla.png",
				width: 800,
				height: 600,
			},
			{
				url: "/images/Mariachispuebla.png",
				width: 1800,
				height: 1600,
				alt: "My custom alt",
			},
		],
		locale: "es_MX",
		type: "website",
	},
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="es">
			<body>
				<ToasterProvider />

				{children}
			</body>
		</html>
	)
}
