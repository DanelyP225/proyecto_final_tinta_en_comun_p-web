import React, { useState } from 'react';
import { createPost } from '../services/postsService';

const CATEGORIES = ['Editorial', 'Reflexión', 'Cultura', 'Tecnología', 'Comunidad'];

export default function CreatePostView({ currentUser, onPublished, onCancel }) {
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('Editorial');
  const [contenido, setContenido] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await createPost({ titulo, categoria, contenido }, currentUser);
      setTitulo('');
      setContenido('');
      setCategoria('Editorial');
      if (onPublished) onPublished();
    } catch (err) {
      setError(err?.message || 'No se pudo publicar la entrada.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-12">
      <div className="rounded-2xl border border-zafiro-borde bg-light-surface p-6 text-light-on-surface shadow-lg sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant/60 pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary-container px-3 py-1 font-mono text-xs font-medium text-light-on-secondary-container">
              <span className="material-symbols-outlined text-sm">edit_note</span>
              <span>Redacción multipanel</span>
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold text-light-primary">
              Nueva publicación
            </h1>
            <p className="mt-1 text-sm text-light-on-surface-variant">
              Publicando como{' '}
              <strong className="text-light-on-surface">
                {currentUser?.nombreCompleto || currentUser?.usuario}
              </strong>{' '}
              <span className="font-mono text-xs">(@{currentUser?.usuario})</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 rounded-lg border border-light-outline-variant px-3.5 py-2 text-sm font-semibold text-light-on-surface-variant transition-colors hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            <span>Volver al muro</span>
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

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="post-titulo"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-light-on-surface-variant"
              >
                Título
              </label>
              <input
                id="post-titulo"
                type="text"
                required
                maxLength={140}
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Escribe un encabezado claro y atractivo"
                className="w-full rounded-lg border border-light-outline-variant bg-light-surface-bright px-3.5 py-2.5 font-display text-lg text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="post-categoria"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-light-on-surface-variant"
              >
                Sección
              </label>
              <select
                id="post-categoria"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="w-full rounded-lg border border-light-outline-variant bg-light-surface-bright px-3.5 py-3 font-mono text-sm text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="post-contenido"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-light-on-surface-variant"
            >
              Contenido
            </label>
            <textarea
              id="post-contenido"
              required
              rows={7}
              value={contenido}
              onChange={(e) => setContenido(e.target.value)}
              placeholder="Comparte tu texto, reflexión o idea con el muro..."
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-bright p-4 font-body text-base leading-relaxed text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-light-outline-variant px-4 py-2.5 text-sm font-semibold text-light-on-surface-variant transition-colors hover:bg-light-surface-container"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-light-secondary px-6 py-2.5 text-sm font-semibold text-light-on-secondary transition-colors hover:bg-naranja-brasa disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-base">send</span>
              <span>{submitting ? 'Publicando...' : 'Publicar en el muro'}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}