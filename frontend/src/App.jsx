import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import Header from './components/Header';
import LoginModal from './components/LoginModal';
import AdminPanel from './components/AdminPanel';
import NoticiaCard from './components/NoticiaCard';

const API = 'http://localhost:5000';

function App() {
  // Estado de autenticación 
  const [token, setToken] = useState(() => localStorage.getItem('fla_token') || '');
  const [showLogin, setShowLogin] = useState(false);

  // Estado de noticias 
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorFeed, setErrorFeed] = useState('');

  // Cargar noticias 
  const cargarNoticias = useCallback(async () => {
    setCargando(true);
    setErrorFeed('');
    try {
      const { data } = await axios.get(`${API}/api/noticias`);
      // Mostrar las más recientes primero
      setNoticias([...data].reverse());
    } catch {
      setErrorFeed('No se pudo conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarNoticias();
  }, [cargarNoticias]);

  // Handlers
  const handleLoginSuccess = (newToken) => {
    setToken(newToken);
    localStorage.setItem('fla_token', newToken);
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('fla_token');
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Eliminar esta noticia?')) return;
    try {
      await axios.delete(`${API}/api/noticias/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      cargarNoticias();
    } catch (err) {
      alert(err.response?.data?.error || 'Error al eliminar la noticia.');
    }
  };

  // Render
  return (
    <div className="min-h-screen bg-gray-50">
      {/*  Navegación  */}
      <Header
        isLoggedIn={!!token}
        onLoginClick={() => setShowLogin(true)}
        onLogout={handleLogout}
      />

      {/*  Modal de Login */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/*  Contenido principal  */}
      <main className="max-w-2xl mx-auto px-4 py-6">

        {/* Panel de administración (solo si está autenticado) */}
        {token && (
          <AdminPanel
            token={token}
            onNoticiaCreada={cargarNoticias}
          />
        )}

        {/* Encabezado del feed */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Noticias</h1>
          <button
            onClick={cargarNoticias}
            className="text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors"
            aria-label="Actualizar noticias"
          >
            ↻ Actualizar
          </button>
        </div>

        {/* Estados del feed */}
        {cargando && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-28 animate-pulse border border-gray-100" />
            ))}
          </div>
        )}

        {!cargando && errorFeed && (
          <div className="text-center py-12">
            <p className="text-4xl mb-3"></p>
            <p className="text-gray-500 text-sm">{errorFeed}</p>
            <button
              onClick={cargarNoticias}
              className="mt-3 text-brand-600 underline text-sm"
            >
              Reintentar
            </button>
          </div>
        )}

        {!cargando && !errorFeed && noticias.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-5xl mb-4">📋</p>
            <p className="text-base font-medium">Aún no hay noticias publicadas.</p>
            {token && (
              <p className="text-sm mt-1">¡Usa el panel de arriba para agregar la primera!</p>
            )}
          </div>
        )}

        {/* Feed de noticias */}
        {!cargando && !errorFeed && noticias.length > 0 && (
          <div className="space-y-4">
            {noticias.map((noticia) => (
              <NoticiaCard
                key={noticia.id}
                noticia={noticia}
                token={token}
                onEliminar={handleEliminar}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-8 mt-4">
        FLA CMS © {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;