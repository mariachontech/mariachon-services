import Hero from "@/components/Hero";
import Entertaiment from "@/components/Entertaiment";
import Inform from "@/components/Inform";
import Footer from "@/components/Footer";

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
};

export default function Home() {
  return (
    <main className="w-screen  text-center bg-[#010A30] flex flex-col justify-center items-center">
      <Hero isSubmenu />
      <section id="entretenimiento">
        <Entertaiment
          title="Entretenimiento"
          paragraph1="Creamos experiencias emocionantes y únicas para ti."
          paragraph2="Nos esforzamos por ofrecer el mejor entretenimiento en vivo, desde eventos sociales, corporativos hasta espectáculos en vivo..."
        />
      </section>
      <section id="mariachis">
        <Inform
          title="Mariachis"
          paragraph1="¿Quieres una fiesta llena de alegría y tradición?"
          paragraph2="Nuestros mariachis son perfectos para amenizar tu evento social "
          imageUrl="/images/mariachon_violin.png"
        />
      </section>
      <section id="marketing">
        <Entertaiment
          title="Marketing"
          paragraph1="El marketing efectivo es la clave para el éxito de cualquier negocio. Nos dedicamos a ayudar a nuestros clientes para alcanzar los objetivos en posicionamiento de marcas y publicidad digital."
        />
      </section>
      <section id="diseño-web">
        <Inform
          title="Diseño web"
          paragraph1="Nuestro equipo de expertos en diseño y desarrollo web trabaja de la mano contigo para entender tus requerimientos y plasmar tu visión en una página web única y cautivadora."
          paragraph2="Ya sea que necesites un sitio web corporativo, una tienda en línea o un blog personalizado, estamos aquí para ayudarte."
          imageUrl="/images/hoche_ai.png"
          invert
        />
      </section>
      <Footer />
    </main>
  );
}
