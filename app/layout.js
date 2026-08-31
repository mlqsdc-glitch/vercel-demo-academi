import "./globals.css";

export const metadata = {
  title: "Login Demo",
  description: "Ejemplo sencillo de login para Vercel"
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}