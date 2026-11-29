import React from 'react';
import { formatPostDate, getAuthorInitials } from '../js/formatters';

const PREVIEW_LIMIT = 240;

export default function PostCard({ post, onReadMore }) {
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

  const rawContent = post.contenido || '';
  const isLong = rawContent.length > PREVIEW_LIMIT;
  const displayContent = isLong
    ? `${rawContent.slice(0, PREVIEW_LIMIT).trimEnd()}...`
    : rawContent;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-light-outline-variant bg-light-surface p-6 text-light-on-surface shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-light-secondary-container px-3 py-1 font-mono text-xs font-medium text-light-on-secondary-container">
            {post.categoria || 'Editorial'}
          </span>
          <time className="font-mono text-xs text-light-on-surface-variant">
            {formatPostDate(post.createdAt)}
          </time>
        </div>

        <h3 className="mb-3 font-display text-2xl font-bold leading-snug text-light-primary">
          <button
            type="button"
            onClick={() => onReadMore && onReadMore(post)}
            className="text-left transition-colors hover:text-light-secondary"
          >
            {post.titulo}
          </button>
        </h3>

        <p className="whitespace-pre-line font-body text-base leading-relaxed text-light-on-surface-variant">
          {displayContent}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => onReadMore && onReadMore(post)}
            className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-semibold text-light-secondary transition-colors hover:text-naranja-brasa"
          >
            <span>Leer más</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        )}
      </div>

      <footer className="mt-6 flex items-center gap-3 border-t border-light-outline-variant/60 pt-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-primary font-mono text-sm font-medium text-light-on-primary">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-light-on-surface">
            {authorLabel}
          </p>
          {post.autorUsuario && (
            <p className="truncate font-mono text-xs text-light-on-surface-variant">
              @{post.autorUsuario}
            </p>
          )}
        </div>
      </footer>
    </article>
  );
}