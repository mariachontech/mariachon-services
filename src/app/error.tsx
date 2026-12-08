"use client";

import { useEffect } from "react";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: Props) {
  useEffect(() => {
    console.error("Error de aplicación:", error.digest ?? error.message);
  }, [error]);

  return (
    <main className="min-h-screen w-full bg-[#010A30] text-white flex flex-col justify-center items-center gap-6 px-6 text-center">
      <h1 className="text-2xl md:text-4xl font-bold">
        No pudimos cargar esta página
      </h1>
      <p className="max-w-xl text-white/80">
        Ocurrió un error inesperado. Puedes intentar de nuevo o volver al inicio.
      </p>
      {error.digest ? (
        <p className="text-xs text-white/50">
          Código de referencia: {error.digest}
        </p>
      ) : null}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={reset}
          className="bg-[#E66400] hover:bg-[#c95a00] text-white py-2 px-6 rounded-3xl"
        >
          Intentar de nuevo
        </button>
        <a
          href="/"
          className="border border-white/40 hover:bg-white/10 text-white py-2 px-6 rounded-3xl"
        >
          Volver al inicio
        </a>
      </div>
    </main>
  );
}
