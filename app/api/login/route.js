import { NextResponse } from "next/server";

const usuarios = {
  admin: {
    password: "Admin123!",
    rol: "Administrador"
  },
  profesor: {
    password: "Profesor123!",
    rol: "Profesor"
  },
  estudiante: {
    password: "Estudiante123!",
    rol: "Estudiante"
  }
};

export async function POST(request) {
  const { usuario, password } = await request.json();
  const cuenta = usuarios[usuario];

  if (!cuenta || cuenta.password !== password) {
    return NextResponse.json(
      { error: "Credenciales incorrectas" },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ ok: true });

  response.cookies.set(
    "usuario_demo",
    JSON.stringify({ usuario, rol: cuenta.rol }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8
    }
  );

  return response;
}