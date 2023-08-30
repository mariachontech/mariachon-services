import "./globals.css"
import { ToasterProvider } from "@/providers/toast-provider"

export const metadata = {
	title: "Mariachon",
	description:
		"Somos una compañía que une la creatividad del entretenimiento, la efectividad del marketing, y la magia de la tecnología para crear experiencias innovadoras para tu empresa.",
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
