 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function ingresar(e) {
    e.preventDefault();
    setError("");

    const respuesta = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario, password })
    });

    if (respuesta.ok) {
      router.push("/bienvenido");
    } else {
      setError("Usuario o contraseña incorrectos.");
    }
  }

  return (
    <main className="contenedor">
      <div className="tarjeta">
        <h1>Iniciar sesión</h1>

        <form onSubmit={ingresar}>
          <label>Usuario</label>
          <input
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="Usuario"
            autoComplete="username"
          />

          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            autoComplete="current-password"
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Ingresar</button>
        </form>

        <div className="ayuda">
          <strong>Usuarios de prueba</strong>
          <p>admin / Admin123!</p>
          <p>profesor / Profesor123!</p>
          <p>estudiante / Estudiante123!</p>
        </div>
      </div>
    </main>
  );
}