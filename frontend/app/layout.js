import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "ReservaLab",
  description: "Reserva de laboratorios do campus",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-zinc-100 text-zinc-900">
        <header className="border-b border-blue-950 bg-blue-950 text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold">ReservaLab</Link>
            <Link href="/reservas/nova" className="bg-white px-4 py-2 text-sm font-bold text-blue-950">
              Nova reserva
            </Link>
          </div>
        </header>
        <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-8">{children}</main>
        <footer className="border-t border-zinc-300 bg-white py-5 text-center text-sm text-zinc-600">
          ReservaLab - Campus Restinga
        </footer>
      </body>
    </html>
  );
}
