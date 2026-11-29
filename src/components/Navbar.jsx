import React from 'react';

export default function Navbar({
  activeView,
  onNavigate,
  currentUser,
  onLogout,
  postsCount = 0,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-zafiro-borde bg-zafiro-abismo/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('muro')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-naranja-brasa text-blanco-perla shadow-sm transition-transform group-hover:scale-105">
            <span className="material-symbols-outlined text-xl">ink_pen</span>
          </span>
          <div>
            <span className="block font-display text-xl font-bold tracking-tight text-blanco-perla sm:text-2xl">
              Tinta en Común
            </span>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-naranja-brasa-claro">
              Muro Editorial · {postsCount} {postsCount === 1 ? 'entrada' : 'entradas'}
            </span>
          </div>
        </button>

        <nav className="flex flex-wrap items-center gap-2 sm:gap-3" aria-label="Navegación principal">
          <button
            type="button"
            onClick={() => onNavigate('muro')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              activeView === 'muro'
                ? 'bg-blanco-perla text-zafiro-profundo'
                : 'border border-zafiro-borde bg-zafiro-elevado text-blanco-perla hover:border-blanco-perla/50'
            }`}
          >
            <span className="material-symbols-outlined text-base">article</span>
            <span>Muro</span>
          </button>

          {currentUser ? (
            <>
              <button
                type="button"
                onClick={() => onNavigate('publicar')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  activeView === 'publicar'
                    ? 'bg-naranja-brasa text-blanco-perla'
                    : 'bg-light-secondary text-light-on-secondary hover:bg-naranja-brasa'
                }`}
              >
                <span className="material-symbols-outlined text-base">edit_square</span>
                <span>Nueva publicación</span>
              </button>

              <div className="hidden items-center gap-2 rounded-lg border border-zafiro-borde bg-zafiro-elevado px-3 py-1.5 md:flex">
                <span className="material-symbols-outlined text-base text-naranja-brasa-claro">
                  person
                </span>
                <span className="text-sm font-medium text-blanco-perla">
                  {currentUser.nombreCompleto || currentUser.usuario}
                </span>
                <span className="font-mono text-xs text-blanco-perla/70">
                  @{currentUser.usuario}
                </span>
              </div>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zafiro-borde px-3 py-2 text-sm font-medium text-blanco-perla/90 transition-colors hover:border-naranja-brasa-claro hover:text-naranja-brasa-claro"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span>Salir</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  activeView === 'login'
                    ? 'bg-naranja-brasa text-blanco-perla'
                    : 'border border-zafiro-borde bg-zafiro-elevado text-blanco-perla hover:border-blanco-perla/50'
                }`}
              >
                <span className="material-symbols-outlined text-base">login</span>
                <span>Iniciar sesión</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('registro')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  activeView === 'registro'
                    ? 'bg-naranja-brasa text-blanco-perla'
                    : 'bg-light-secondary text-light-on-secondary hover:bg-naranja-brasa'
                }`}
              >
                <span className="material-symbols-outlined text-base">person_add</span>
                <span>Registrarse</span>
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}