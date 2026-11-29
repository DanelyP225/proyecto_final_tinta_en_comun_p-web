import React, { useEffect, useState } from 'react';
import { loginUser, registerUser } from '../services/authService';

export default function AuthView({ mode = 'login', onModeChange, onSuccess }) {
  const isRegister = mode === 'registro';

  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setError('');
  }, [mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (isRegister) {
        await registerUser({ usuario, clave, nombre, apellido });
      } else {
        await loginUser({ usuario, clave });
      }

      setUsuario('');
      setClave('');
      setNombre('');
      setApellido('');
      if (onSuccess) onSuccess();
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/email-already-in-use') {
        setError('Ese nombre de usuario ya está registrado. Prueba con otro.');
      } else if (code === 'auth/weak-password') {
        setError('La clave debe tener al menos 6 caracteres.');
      } else if (
        code === 'auth/invalid-credential' ||
        code === 'auth/user-not-found' ||
        code === 'auth/wrong-password'
      ) {
        setError('Usuario o clave incorrectos. Verifica tus datos.');
      } else {
        setError(err?.message || 'No se pudo completar la operación.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-zafiro-borde bg-light-surface text-light-on-surface shadow-lg md:grid-cols-12">
        <div className="flex flex-col justify-between bg-zafiro-elevado p-6 text-blanco-perla sm:p-8 md:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-zafiro-abismo px-3 py-1 font-mono text-xs text-naranja-brasa-claro">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              <span>Acceso de autores</span>
            </span>

            <h1 className="mt-5 font-display text-3xl font-bold leading-tight">
              {isRegister ? 'Crea tu perfil en Tinta en Común.' : 'Bienvenido de vuelta.'}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-blanco-perla/80">
              {isRegister
                ? 'Regístrate con tu nombre de usuario, clave, nombre y apellido para publicar en el muro.'
                : 'Inicia sesión con tu nombre de usuario y clave para redactar nuevas publicaciones.'}
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-zafiro-borde bg-zafiro-abismo/80 p-4 text-xs text-blanco-perla/80">
            <p className="font-mono uppercase tracking-wider text-naranja-brasa-claro">
              Nota de acceso
            </p>
            <p className="mt-1 leading-relaxed">
              El muro de lectura es público. Solo necesitas iniciar sesión cuando quieras
              crear una publicación.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 md:col-span-7">
          <div className="mb-6 flex rounded-xl bg-light-surface-container p-1">
            <button
              type="button"
              onClick={() => onModeChange('login')}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
                !isRegister
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => onModeChange('registro')}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
                isRegister
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Registrarse
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-light-error bg-light-error/10 px-4 py-3 text-sm font-medium text-light-error"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="registro-nombre"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-light-on-surface-variant"
                  >
                    Nombre
                  </label>
                  <input
                    id="registro-nombre"
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Danely"
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-bright px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="registro-apellido"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-light-on-surface-variant"
                  >
                    Apellido
                  </label>
                  <input
                    id="registro-apellido"
                    type="text"
                    required
                    value={apellido}
                    onChange={(e) => setApellido(e.target.value)}
                    placeholder="Ej. Luis"
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-bright px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="auth-usuario"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-light-on-surface-variant"
              >
                Usuario
              </label>
              <input
                id="auth-usuario"
                type="text"
                required
                autoComplete="username"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ej. danely_itla"
                className="w-full rounded-lg border border-light-outline-variant bg-light-surface-bright px-3.5 py-2.5 font-mono text-sm text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="auth-clave"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-light-on-surface-variant"
              >
                Clave
              </label>
              <input
                id="auth-clave"
                type="password"
                required
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className="w-full rounded-lg border border-light-outline-variant bg-light-surface-bright px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-light-secondary px-5 py-3 text-sm font-semibold text-light-on-secondary transition-colors hover:bg-naranja-brasa disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-base">
                {isRegister ? 'person_add' : 'login'}
              </span>
              <span>
                {submitting
                  ? 'Procesando...'
                  : isRegister
                  ? 'Crear cuenta y entrar'
                  : 'Iniciar sesión'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}