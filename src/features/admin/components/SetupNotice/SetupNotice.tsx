import { TriangleAlert } from 'lucide-react';

/**
 * Lo que muestra el panel cuando falta configurar algo (la base, el secreto
 * de sesión) en lugar de un formulario que no puede funcionar.
 */
export function SetupNotice({ title, body }: { title: string; body: string }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 py-12">
      <div
        role="alert"
        className="flex flex-col gap-3 rounded-card border border-hairline bg-surface p-6"
      >
        <TriangleAlert aria-hidden className="size-6 text-accent" />
        <h1 className="text-xl font-medium">{title}</h1>
        <p className="text-sm leading-relaxed text-body">{body}</p>
      </div>
    </main>
  );
}
