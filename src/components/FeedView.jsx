import React from 'react';
import PostCard from './PostCard';

export default function FeedView({
  posts,
  loading,
  error,
  currentUser,
  onNavigate,
  onReadMore,
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-zafiro-borde bg-zafiro-elevado p-6 sm:p-8 lg:col-span-8">
          <div className="overflow-hidden">
            <p className="mask-rise-kicker mb-3 font-mono text-xs uppercase tracking-widest text-naranja-brasa-claro">
              Edición Abierta · Lectura Pública
            </p>
          </div>

          <div className="overflow-hidden">
            <h1 className="mask-rise-1 font-display text-4xl font-bold leading-tight text-blanco-perla sm:text-5xl">
              Voces, ideas y tinta en un mismo muro.
            </h1>
          </div>

          <div className="overflow-hidden">
            <p className="mask-rise-2 mt-4 max-w-2xl font-body text-base leading-relaxed text-blanco-perla/85">
              Explora las publicaciones compartidas por la comunidad en formato editorial
              multipanel. Leer es abierto para todos; inicia sesión o regístrate para
              sumar tu propia entrada.
            </p>
          </div>
        </div>

        <aside className="flex flex-col justify-between rounded-2xl border border-light-outline-variant bg-light-surface p-6 text-light-on-surface lg:col-span-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary-container px-3 py-1 font-mono text-xs font-medium text-light-on-secondary-container">
              <span className="material-symbols-outlined text-sm">auto_stories</span>
              <span>Panel de participación</span>
            </span>

            <h2 className="mt-4 font-display text-2xl font-bold text-light-primary">
              {currentUser
                ? `Hola, ${currentUser.nombre || currentUser.usuario}`
                : '¿Listo para escribir?'}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-light-on-surface-variant">
              {currentUser
                ? 'Tu sesión está activa. Redacta una nueva publicación para el muro en cualquier momento.'
                : 'Crea una cuenta para publicar tus textos.'}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {currentUser ? (
              <button
                type="button"
                onClick={() => onNavigate('publicar')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-light-secondary px-4 py-2.5 text-sm font-semibold text-light-on-secondary transition-colors hover:bg-naranja-brasa"
              >
                <span className="material-symbols-outlined text-base">edit_square</span>
                <span>Crear publicación</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('registro')}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-light-secondary px-4 py-2.5 text-sm font-semibold text-light-on-secondary transition-colors hover:bg-naranja-brasa"
                >
                  <span className="material-symbols-outlined text-base">person_add</span>
                  <span>Crear cuenta</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-light-primary px-4 py-2.5 text-sm font-semibold text-light-primary transition-colors hover:bg-light-surface-container"
                >
                  <span className="material-symbols-outlined text-base">login</span>
                  <span>Iniciar sesión</span>
                </button>
              </>
            )}
          </div>
        </aside>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-light-error bg-light-error/10 px-4 py-3 text-sm font-medium text-blanco-perla"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-xl border border-zafiro-borde bg-zafiro-elevado/60 p-6"
            />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-2xl border border-zafiro-borde bg-zafiro-elevado p-10 text-center">
          <span className="material-symbols-outlined text-4xl text-naranja-brasa-claro">
            draft
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-blanco-perla">
            Aún no hay publicaciones en el muro
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-blanco-perla/80">
            Sé la primera persona en compartir una nota, reflexión o noticia con la comunidad.
          </p>
          {currentUser && (
            <button
              type="button"
              onClick={() => onNavigate('publicar')}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-light-secondary px-5 py-2.5 text-sm font-semibold text-light-on-secondary transition-colors hover:bg-naranja-brasa"
            >
              <span className="material-symbols-outlined text-base">edit_square</span>
              <span>Escribir la primera entrada</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onReadMore={onReadMore}
            />
          ))}
        </div>
      )}
    </section>
  );
}