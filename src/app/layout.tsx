import "./globals.css"
import { ToasterProvider } from "@/providers/toast-provider"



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
