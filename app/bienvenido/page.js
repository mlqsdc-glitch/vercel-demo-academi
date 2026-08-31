import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Bienvenido() {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("usuario_demo");

  if (!cookie) {
    redirect("/");
  }

  let usuario;
  try {
    usuario = JSON.parse(cookie.value);
  } catch {
    redirect("/");
  }

  return (
    <main className="contenedor">
      <div className="tarjeta bienvenida">
        <h1>Esta es una prueba de uso para tareas  de música</h1>
        <p>Usuario: <strong>{usuario.usuario}</strong></p>
        <p>Rol: <strong>{usuario.rol}</strong></p>

        <form action="/api/logout" method="POST">
          <button type="submit">Cerrar sesión</button>
        </form>
      </div>
    </main>
  );
}
