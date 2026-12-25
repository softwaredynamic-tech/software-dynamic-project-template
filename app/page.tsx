import { desc, eq } from "drizzle-orm";
import { currentUser } from "@/features/auth/server";
import { Access, Exit } from "@/features/auth/access";
import { notes } from "@/features/notes/schema";
import { saveNote } from "@/features/notes/actions";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
export const dynamic = "force-dynamic";
export default async function Home() {
  const user = await currentUser();
  const rows = user
    ? await db()
        .select({ id: notes.id, body: notes.body })
        .from(notes)
        .where(eq(notes.owner, user.id))
        .orderBy(desc(notes.created))
        .limit(50)
    : [];
  return (
    <main className="mx-auto max-w-xl px-6 py-12 sm:pt-24">
      <header className="mb-9 flex items-center justify-between">
        <span className="font-semibold tracking-tight">
          <span className="mr-2 inline-block size-3 rounded-sm bg-emerald-700" />
          Software Dynamic
        </span>
        {user && <Exit />}
      </header>
      <section className="rounded-3xl border border-black/10 bg-white p-7 shadow-sm">
        <h1 className="mb-6 text-3xl font-semibold tracking-tight">
          {user ? "Mis notas" : "Accede a tus notas"}
        </h1>
        {user ? (
          <>
            <form action={saveNote} className="grid gap-3">
              <textarea
                name="body"
                aria-label="Nueva nota"
                className="rounded-xl border p-3"
                placeholder="Escribe una nota privada…"
                maxLength={240}
                required
              />
              <Button className="justify-self-end bg-emerald-800">Guardar nota</Button>
            </form>
            {rows.length ? (
              <ul className="mt-5 divide-y">
                {rows.map((row) => (
                  <li className="py-4 whitespace-pre-wrap break-words" key={row.id}>
                    {row.body}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-sm">Todavía no tienes notas.</p>
            )}
          </>
        ) : (
          <Access />
        )}
      </section>
    </main>
  );
}
