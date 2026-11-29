import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../firebase/config';

const POSTS_COLLECTION = 'publicaciones';

export const subscribeToPosts = (onData, onError) => {
  const postsQuery = query(
    collection(db, POSTS_COLLECTION),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    postsQuery,
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
};

export const createPost = async ({ titulo, contenido, categoria = 'Editorial' }, currentUser) => {
  if (!currentUser?.uid) {
    throw new Error('Debes iniciar sesión para publicar en el muro.');
  }

  const cleanTitle = titulo.trim();
  const cleanContent = contenido.trim();

  if (!cleanTitle || !cleanContent) {
    throw new Error('Escribe un título y el cuerpo de tu publicación.');
  }

  return addDoc(collection(db, POSTS_COLLECTION), {
    titulo: cleanTitle,
    contenido: cleanContent,
    categoria: categoria.trim() || 'Editorial',
    autorUid: currentUser.uid,
    autorUsuario: currentUser.usuario,
    autorNombre: currentUser.nombre,
    autorApellido: currentUser.apellido,
    autorNombreCompleto:
      currentUser.nombreCompleto || `${currentUser.nombre} ${currentUser.apellido}`.trim(),
    createdAt: serverTimestamp(),
  });
};

export const updatePost = async (
  postId,
  { titulo, contenido, categoria = 'Editorial' },
  currentUser,
  postAuthorUid
) => {
  if (!currentUser?.uid) {
    throw new Error('Debes iniciar sesión para editar una publicación.');
  }

  if (postAuthorUid && currentUser.uid !== postAuthorUid) {
    throw new Error('Solo el autor puede editar esta publicación.');
  }

  const cleanTitle = titulo.trim();
  const cleanContent = contenido.trim();

  if (!cleanTitle || !cleanContent) {
    throw new Error('Escribe un título y el cuerpo de tu publicación.');
  }

  const postRef = doc(db, POSTS_COLLECTION, postId);

  return updateDoc(postRef, {
    titulo: cleanTitle,
    contenido: cleanContent,
    categoria: categoria.trim() || 'Editorial',
    updatedAt: serverTimestamp(),
  });
};

export const deletePost = async (postId, currentUser, postAuthorUid) => {
  if (!currentUser?.uid) {
    throw new Error('Debes iniciar sesión para eliminar una publicación.');
  }

  if (postAuthorUid && currentUser.uid !== postAuthorUid) {
    throw new Error('Solo el autor puede eliminar esta publicación.');
  }

  const postRef = doc(db, POSTS_COLLECTION, postId);
  return deleteDoc(postRef);
};