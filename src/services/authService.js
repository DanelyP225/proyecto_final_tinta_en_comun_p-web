import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { normalizeUsername, usernameToInternalEmail } from '../js/formatters';

export const registerUser = async ({ usuario, clave, nombre, apellido }) => {
  const cleanUsername = normalizeUsername(usuario);
  const cleanNombre = nombre.trim();
  const cleanApellido = apellido.trim();

  if (!cleanUsername || !clave || !cleanNombre || !cleanApellido) {
    throw new Error('Completa tu usuario, clave, nombre y apellido.');
  }

  const email = usernameToInternalEmail(cleanUsername);
  const credential = await createUserWithEmailAndPassword(auth, email, clave);
  const user = credential.user;

  await updateProfile(user, {
    displayName: `${cleanNombre} ${cleanApellido}`,
  });

  const userProfile = {
    uid: user.uid,
    usuario: cleanUsername,
    nombre: cleanNombre,
    apellido: cleanApellido,
    nombreCompleto: `${cleanNombre} ${cleanApellido}`,
    createdAt: serverTimestamp(),
  };

  await setDoc(doc(db, 'usuarios', user.uid), userProfile);
  return userProfile;
};

export const loginUser = async ({ usuario, clave }) => {
  const cleanUsername = normalizeUsername(usuario);
  if (!cleanUsername || !clave) {
    throw new Error('Ingresa tu nombre de usuario y clave.');
  }

  const email = usernameToInternalEmail(cleanUsername);
  const credential = await signInWithEmailAndPassword(auth, email, clave);
  const snap = await getDoc(doc(db, 'usuarios', credential.user.uid));

  return snap.exists()
    ? snap.data()
    : {
        uid: credential.user.uid,
        usuario: cleanUsername,
        nombre: credential.user.displayName?.split(' ')[0] || cleanUsername,
        apellido: credential.user.displayName?.split(' ').slice(1).join(' ') || '',
        nombreCompleto: credential.user.displayName || cleanUsername,
      };
};

export const logoutUser = async () => {
  await signOut(auth);
};

export const subscribeToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      callback(null);
      return;
    }

    try {
      const snap = await getDoc(doc(db, 'usuarios', firebaseUser.uid));
      if (snap.exists()) {
        callback(snap.data());
      } else {
        callback({
          uid: firebaseUser.uid,
          usuario: firebaseUser.email?.split('@')[0] || 'lector',
          nombre: firebaseUser.displayName?.split(' ')[0] || 'Lector',
          apellido: firebaseUser.displayName?.split(' ').slice(1).join(' ') || '',
          nombreCompleto: firebaseUser.displayName || 'Lector',
        });
      }
    } catch {
      callback({
        uid: firebaseUser.uid,
        usuario: firebaseUser.email?.split('@')[0] || 'lector',
        nombre: firebaseUser.displayName?.split(' ')[0] || 'Lector',
        apellido: '',
        nombreCompleto: firebaseUser.displayName || 'Lector',
      });
    }
  });
};