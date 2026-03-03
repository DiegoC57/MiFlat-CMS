// LoginModal.jsx — Modal de autenticación del administrador
import { useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000';

export default function LoginModal({ onClose, onLoginSuccess }) {
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await axios.post(`${API}/api/login`, form);
            localStorage.setItem('fla_token', data.token);
            onLoginSuccess(data.token);
            onClose();
        } catch (err) {
            setError(err.response?.data?.error || 'Error al conectar con el servidor.');
        } finally {
            setLoading(false);
        }
    };

    return (
        /* Overlay */
        <div
            className="modal-overlay fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            {/* Card del modal */}
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 card-enter">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-bold text-gray-800">Acceso Administrador</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                        aria-label="Cerrar"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Usuario</label>
                        <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            required
                            autoComplete="username"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
                         transition text-base"
                            placeholder="admin"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            autoComplete="current-password"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
                         transition text-base"
                            placeholder="••••••••"
                        />
                    </div>

                    {error && (
                        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-brand-600 hover:bg-brand-700 active:bg-brand-800 disabled:opacity-60
                       text-white font-semibold py-3 rounded-lg transition-colors duration-150 text-base"
                    >
                        {loading ? 'Verificando...' : 'Ingresar'}
                    </button>
                </form>
            </div>
        </div>
    );
}
