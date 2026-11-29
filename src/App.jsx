import React, { useEffect, useState } from 'react';
import AuthView from './components/AuthView';
import CreatePostView from './components/CreatePostView';
import FeedView from './components/FeedView';
import Navbar from './components/Navbar';
import PostDetailView from './components/PostDetailView';
import { logoutUser, subscribeToAuthChanges } from './services/authService';
import { subscribeToPosts } from './services/postsService';

export default function App() {
  const [activeView, setActiveView] = useState('muro');
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  const [posts, setPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [postsError, setPostsError] = useState('');

  useEffect(() => {
    const unsubscribeAuth = subscribeToAuthChanges((userProfile) => {
      setCurrentUser(userProfile);
      setAuthReady(true);
    });

    const unsubscribePosts = subscribeToPosts(
      (items) => {
        setPosts(items);
        setPostsLoading(false);
        setPostsError('');
      },
      () => {
        setPostsError(
          'No se pudieron cargar las publicaciones. Verifica las reglas o conexión de Firestore.'
        );
        setPostsLoading(false);
      }
    );

    return () => {
      unsubscribeAuth();
      unsubscribePosts();
    };
  }, []);

  const handleNavigate = (view) => {
    if (view === 'publicar' && !currentUser) {
      setActiveView('login');
      return;
    }
    setActiveView(view);
  };

  const handleOpenPost = (post) => {
    setSelectedPost(post);
    setActiveView('detalle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    await logoutUser();
    if (activeView === 'publicar') {
      setActiveView('muro');
    }
  };

  return (
    <div className="min-h-screen bg-zafiro-profundo text-blanco-perla flex flex-col">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
        postsCount={posts.length}
      />

      <main className="flex-1">
        {!authReady ? (
          <div className="mx-auto max-w-6xl px-4 py-16 text-center">
            <p className="font-mono text-sm text-naranja-brasa-claro">
              Cargando sesión de Tinta en Común...
            </p>
          </div>
        ) : activeView === 'login' || activeView === 'registro' ? (
          <AuthView
            mode={activeView}
            onModeChange={(nextMode) => setActiveView(nextMode)}
            onSuccess={() => setActiveView('muro')}
          />
        ) : activeView === 'publicar' ? (
          <CreatePostView
            currentUser={currentUser}
            onPublished={() => setActiveView('muro')}
            onCancel={() => setActiveView('muro')}
          />
        ) : activeView === 'detalle' && selectedPost ? (
          <PostDetailView
            post={selectedPost}
            allPosts={posts}
            currentUser={currentUser}
            onSelectPost={handleOpenPost}
            onBackToFeed={() => setActiveView('muro')}
          />
        ) : (
          <FeedView
            posts={posts}
            loading={postsLoading}
            error={postsError}
            currentUser={currentUser}
            onNavigate={handleNavigate}
            onReadMore={handleOpenPost}
          />
        )}
      </main>

      <footer className="border-t border-zafiro-borde bg-zafiro-abismo py-6 text-center text-xs text-blanco-perla/75">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-display text-sm font-semibold text-blanco-perla">
            Tinta en Común
          </p>
          <p className="mt-1 font-mono">
            Proyecto Final · Programación Web · Hecho con amor por Danely Pamela
          </p>
        </div>
      </footer>
    </div>
  );
}