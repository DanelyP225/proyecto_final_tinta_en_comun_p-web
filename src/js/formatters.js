export const normalizeUsername = (username = '') =>
  username.trim().toLowerCase().replace(/\s+/g, '');

export const usernameToInternalEmail = (username = '') =>
  `${normalizeUsername(username)}@tintaencomun.app`;

export const getAuthorInitials = (firstName = '', lastName = '', username = '') => {
  const f = firstName.trim().charAt(0).toUpperCase();
  const l = lastName.trim().charAt(0).toUpperCase();
  if (f && l) return `${f}${l}`;
  if (f) return f;
  return normalizeUsername(username).slice(0, 2).toUpperCase() || 'TC';
};

export const formatPostDate = (dateInput) => {
  if (!dateInput) return 'Hoy';
  const date = dateInput?.toDate ? dateInput.toDate() : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return 'Hoy';

  return date.toLocaleDateString('es-DO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};