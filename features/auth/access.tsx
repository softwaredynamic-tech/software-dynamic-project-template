"use client";
import { createAuthClient } from "better-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
const client = createAuthClient();
export function Exit() {
  return (
    <button
      type="button"
      className="text-sm underline underline-offset-4"
      onClick={async () => {
        await client.signOut();
        location.reload();
      }}
    >
      Salir
    </button>
  );
}
export function Access() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (process.env.NODE_ENV === "production")
    return (
      <Button onClick={() => client.signIn.social({ provider: "google", callbackURL: "/" })}>
        Continuar con Google
      </Button>
    );
  return (
    <form
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        const data = new FormData(e.currentTarget);
        const input = { email: String(data.get("email")), password: String(data.get("password")) };
        try {
          const signup = (e.nativeEvent as SubmitEvent).submitter?.id === "register";
          const result = signup
            ? await client.signUp.email({ ...input, name: "Demo" })
            : await client.signIn.email(input);
          if (result.error) setError("No se pudo acceder. Revisa tus datos o crea una cuenta.");
          else location.reload();
        } catch {
          setError("Error de conexión");
        } finally {
          setBusy(false);
        }
      }}
    >
      <label htmlFor="email" className="grid gap-2 text-sm">
        Correo de prueba
        <Input id="email" name="email" type="email" placeholder="demo@example.com" required />
      </label>
      <label htmlFor="password" className="grid gap-2 text-sm">
        Contraseña
        <Input
          id="password"
          name="password"
          type="password"
          minLength={8}
          placeholder="Mínimo 8 caracteres"
          required
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={busy}>
          Entrar
        </Button>
        <Button id="register" type="submit" variant="outline" disabled={busy}>
          Crear cuenta local
        </Button>
      </div>
    </form>
  );
}
