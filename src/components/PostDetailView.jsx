import React, { useEffect, useState } from 'react';
import { formatPostDate, getAuthorInitials } from '../js/formatters';
import { deletePost, updatePost } from '../services/postsService';

export default function PostDetailView({
  post,
  allPosts = [],
  currentUser = null,
  onSelectPost,
  onBackToFeed,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('Editorial');
  const [contenido, setContenido] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    if (post) {
      setTitulo(post.titulo || '');
      setCategoria(post.categoria || 'Editorial');
      setContenido(post.contenido || '');
      setIsEditing(false);
      setConfirmDelete(false);
      setErrorMsg('');
      setSavedNotice('');
    }
  }, [post]);

  if (!post) return null;

  const canManagePost = Boolean(
    currentUser?.uid && post.autorUid && currentUser.uid === post.autorUid
  );

  const initials = getAuthorInitials(
    post.autorNombre,
    post.autorApellido,
    post.autorUsuario
  );

  const authorLabel =
    post.autorNombreCompleto ||
    `${post.autorNombre || ''} ${post.autorApellido || ''}`.trim() ||
    post.autorUsuario ||
    'Autor invitado';

  const moreByAuthor = allPosts.filter((item) => {
    if (item.id === post.id) return false;
    if (post.autorUid && item.autorUid) {
      return item.autorUid === post.autorUid;
    }
    return item.autorUsuario && item.autorUsuario === post.autorUsuario;
  });

  const handleStartEdit = () => {
    setTitulo(post.titulo || '');
    setCategoria(post.categoria || 'Editorial');
    setContenido(post.contenido || '');
    setConfirmDelete(false);
    setErrorMsg('');
    setSavedNotice('');
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setTitulo(post.titulo || '');
    setCategoria(post.categoria || 'Editorial');
    setContenido(post.contenido || '');
    setErrorMsg('');
    setIsEditing(false);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSavedNotice('');
    setSaving(true);

    try {
      const cleanTitle = titulo.trim();
      const cleanCategory = (categoria || 'Editorial').trim() || 'Editorial';
      const cleanContent = contenido.trim();

      await updatePost(
        post.id,
        {
          titulo: cleanTitle,
          categoria: cleanCategory,
          contenido: cleanContent,
        },
        currentUser,
        post.autorUid
      );

      if (onSelectPost) {
        onSelectPost({
          ...post,
          titulo: cleanTitle,
          categoria: cleanCategory,
          contenido: cleanContent,
          updatedAt: new Date(),
        });
      }

      setIsEditing(false);
      setSavedNotice('Publicación actualizada correctamente.');
    } catch (err) {
      setErrorMsg(err?.message || 'No se pudo guardar la edición.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    setErrorMsg('');
    setDeleting(true);

    try {
      await deletePost(post.id, currentUser, post.autorUid);
      if (onBackToFeed) {
        onBackToFeed();
      }
    } catch (err) {
      setErrorMsg(err?.message || 'No se pudo eliminar la publicación.');
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToFeed}
          className="inline-flex items-center gap-2 rounded-lg border border-zafiro-borde bg-zafiro-elevado px-4 py-2 text-sm font-semibold text-blanco-perla transition-colors hover:border-blanco-perla/50"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Volver al muro</span>
        </button>

        {canManagePost && !isEditing && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleStartEdit}
              disabled={deleting}
              className="inline-flex items-center gap-2 rounded-lg bg-light-secondary px-4 py-2 text-sm font-semibold text-light-on-secondary transition-colors hover:bg-naranja-brasa disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-base">edit</span>
              <span>Editar entrada</span>
            </button>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setConfirmDelete(true);
                }}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-lg border border-light-error/70 bg-zafiro-elevado px-4 py-2 text-sm font-semibold text-blanco-perla transition-colors hover:bg-light-error/20 disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-base">delete</span>
                <span>Eliminar</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-light-error bg-zafiro-elevado px-3 py-1.5">
                <span className="text-xs font-medium text-blanco-perla">
                  ¿Borrar esta entrada?
                </span>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  disabled={deleting}
                  className="rounded-md bg-light-error px-3 py-1 text-xs font-semibold text-blanco-perla transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {deleting ? 'Borrando...' : 'Sí, eliminar'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  disabled={deleting}
                  className="rounded-md border border-zafiro-borde px-2.5 py-1 text-xs font-medium text-blanco-perla/80 hover:text-blanco-perla disabled:opacity-50"
                >
                  No
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-light-error bg-light-error/10 px-4 py-3 text-sm font-medium text-blanco-perla"
        >
          {errorMsg}
        </div>
      )}

      {savedNotice && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-zafiro-borde bg-zafiro-elevado px-4 py-3 text-sm font-medium text-naranja-brasa-claro"
        >
          {savedNotice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="rounded-2xl border border-light-outline-variant bg-light-surface p-6 text-light-on-surface shadow-lg sm:p-10 lg:col-span-8">
          {isEditing ? (
            <form onSubmit={handleSaveEdit} className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-light-secondary-container px-3.5 py-1 font-mono text-xs font-medium text-light-on-secondary-container">
                  Editando entrada
                </span>
                <time className="font-mono text-xs text-light-on-surface-variant">
                  {formatPostDate(post.createdAt)}
                </time>
              </div>

              <div>
                <label
                  htmlFor="edit-post-title"
                  className="mb-1.5 block font-mono text-xs font-medium text-light-on-surface-variant"
                >
                  Título
                </label>
                <input
                  id="edit-post-title"
                  type="text"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container px-4 py-2.5 font-display text-xl font-bold text-light-on-surface focus:border-light-primary focus:outline-none"
                  placeholder="Título de la publicación"
                  disabled={saving}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-post-category"
                  className="mb-1.5 block font-mono text-xs font-medium text-light-on-surface-variant"
                >
                  Categoría
                </label>
                <input
                  id="edit-post-category"
                  type="text"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container px-4 py-2 font-mono text-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  placeholder="Ej. Reflexión, Noticia, Editorial"
                  disabled={saving}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-post-content"
                  className="mb-1.5 block font-mono text-xs font-medium text-light-on-surface-variant"
                >
                  Contenido
                </label>
                <textarea
                  id="edit-post-content"
                  rows={10}
                  value={contenido}
                  onChange={(e) => setContenido(e.target.value)}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container p-4 font-body text-base leading-relaxed text-light-on-surface focus:border-light-primary focus:outline-none"
                  placeholder="Escribe el texto de tu publicación..."
                  disabled={saving}
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  disabled={saving}
                  className="rounded-lg border border-light-outline-variant px-4 py-2.5 text-sm font-semibold text-light-on-surface transition-colors hover:bg-light-surface-container disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-light-secondary px-5 py-2.5 text-sm font-semibold text-light-on-secondary transition-colors hover:bg-naranja-brasa disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-base">check</span>
                  <span>{saving ? 'Guardando...' : 'Guardar cambios'}</span>
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-light-secondary-container px-3.5 py-1 font-mono text-xs font-medium text-light-on-secondary-container">
                    {post.categoria || 'Editorial'}
                  </span>
                  {post.updatedAt && (
                    <span className="inline-flex items-center rounded-full border border-light-outline-variant px-2.5 py-0.5 font-mono text-[11px] text-light-on-surface-variant">
                      Editado
                    </span>
                  )}
                </div>
                <time className="font-mono text-xs text-light-on-surface-variant">
                  {formatPostDate(post.createdAt)}
                </time>
              </div>

              <h1 className="font-display text-3xl font-bold leading-tight text-light-primary sm:text-4xl">
                {post.titulo}
              </h1>

              <div className="mt-6 flex items-center gap-3 border-y border-light-outline-variant/60 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-light-primary font-mono text-sm font-medium text-light-on-primary">
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-light-on-surface">{authorLabel}</p>
                  {post.autorUsuario && (
                    <p className="font-mono text-xs text-light-on-surface-variant">
                      @{post.autorUsuario}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-7 whitespace-pre-line font-body text-base leading-8 text-light-on-surface sm:text-lg">
                {post.contenido}
              </div>
            </>
          )}
        </article>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-zafiro-borde bg-zafiro-elevado p-6 text-blanco-perla">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-zafiro-abismo px-3 py-1 font-mono text-xs text-naranja-brasa-claro">
              <span className="material-symbols-outlined text-sm">library_books</span>
              <span>Archivo del autor</span>
            </span>

            <h2 className="mt-4 font-display text-2xl font-bold">
              Más de {post.autorNombre || authorLabel}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-blanco-perla/75">
              Otras entradas publicadas por{' '}
              <span className="font-mono">@{post.autorUsuario || 'este perfil'}</span> en
              el muro.
            </p>

            {moreByAuthor.length === 0 ? (
              <div className="mt-5 rounded-xl border border-zafiro-borde bg-zafiro-abismo/70 p-4 text-xs text-blanco-perla/75">
                Por ahora esta es la única publicación de este autor en el muro.
              </div>
            ) : (
              <ul className="mt-5 space-y-3">
                {moreByAuthor.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectPost(item)}
                      className="group w-full rounded-xl border border-zafiro-borde bg-zafiro-abismo/80 p-4 text-left transition-colors hover:border-naranja-brasa-claro"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-naranja-brasa-claro">
                        <span>{item.categoria || 'Editorial'}</span>
                        <span>{formatPostDate(item.createdAt)}</span>
                      </div>
                      <p className="mt-1.5 font-display text-base font-bold text-blanco-perla group-hover:text-naranja-brasa-claro">
                        {item.titulo}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-blanco-perla/75">
                        {item.contenido}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}