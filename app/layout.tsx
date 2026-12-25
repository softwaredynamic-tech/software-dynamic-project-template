import "./globals.css";
export const metadata = { title: "Software Dynamic · Mis notas" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-[#f4f5ef] text-[#162f2a] antialiased">{children}</body>
    </html>
  );
}
