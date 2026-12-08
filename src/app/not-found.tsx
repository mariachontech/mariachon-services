import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-[#010A30] text-white flex flex-col justify-center items-center gap-6 px-6 text-center">
      <p className="text-6xl md:text-8xl font-bold text-[#E66400]">404</p>
      <h1 className="text-2xl md:text-4xl font-bold">Página no encontrada</h1>
      <p className="max-w-xl text-white/80">
        La dirección que buscas no existe o dejó de estar disponible.
      </p>
      <Link
        href="/"
        className="bg-[#E66400] hover:bg-[#c95a00] text-white py-2 px-6 rounded-3xl"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
