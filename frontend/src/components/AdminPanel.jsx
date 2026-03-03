// Panel de creación de noticias
import { useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000';

const PLANTILLAS = [
    { value: 'texto', label: 'C — Solo Texto' },
    { value: 'imagen-texto', label: 'B — Imagen + Texto' },
    { value: 'pdf', label: 'A — Documento PDF' },
];

export default function AdminPanel({ token, onNoticiaCreada }) {
    const [form, setForm] = useState({
        titulo: '',
        contenido: '',
        plantilla: 'texto',
    });
    const [archivo, setArchivo] = useState(null);
    const [imagen, setImagen] = useState(null);
    const [status, setStatus] = useState({ tipo: '', msg: '' }); // tipo: 'ok' | 'error'
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        // Limpiar archivos al cambiar plantilla
        if (e.target.name === 'plantilla') {
            setArchivo(null);
            setImagen(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ tipo: '', msg: '' });
        setLoading(true);

        try {
            const data = new FormData();
            data.append('titulo', form.titulo);
            data.append('contenido', form.contenido);
            data.append('plantilla', form.plantilla);
            if (form.plantilla === 'pdf' && archivo) data.append('archivo', archivo);
            if (form.plantilla === 'imagen-texto' && imagen) data.append('imagen', imagen);

            await axios.post(`${API}/api/noticias`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            setStatus({ tipo: 'ok', msg: ' Noticia publicada exitosamente.' });
            setForm({ titulo: '', contenido: '', plantilla: 'texto' });
            setArchivo(null);
            setImagen(null);
            onNoticiaCreada(); // Refresca el feed
        } catch (err) {
            setStatus({
                tipo: 'error',
                msg: err.response?.data?.error || 'Error al publicar la noticia.',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 bg-brand-600 text-white rounded-lg flex items-center justify-center text-sm">✏</span>
                Nueva Noticia
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Plantilla */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tipo de plantilla
                    </label>
                    <select
                        name="plantilla"
                        value={form.plantilla}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800
                       focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
                       bg-white text-base"
                    >
                        {PLANTILLAS.map((p) => (
                            <option key={p.value} value={p.value}>{p.label}</option>
                        ))}
                    </select>
                </div>

                {/* Título */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                    <input
                        type="text"
                        name="titulo"
                        value={form.titulo}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800
                       focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
                       text-base"
                        placeholder="Título de la noticia..."
                    />
                </div>

                {/* Contenido (no requerido para PDF) */}
                {form.plantilla !== 'pdf' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contenido</label>
                        <textarea
                            name="contenido"
                            value={form.contenido}
                            onChange={handleChange}
                            rows={4}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
                         text-base resize-none"
                            placeholder="Redacta el contenido de la noticia..."
                        />
                    </div>
                )}

                {/* Campo de imagen (plantilla B) */}
                {form.plantilla === 'imagen-texto' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Imagen <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/gif"
                            required
                            onChange={(e) => setImagen(e.target.files[0])}
                            className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4
                         file:rounded-lg file:border-0 file:text-sm file:font-medium
                         file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100
                         border border-gray-300 rounded-lg cursor-pointer"
                        />
                        {imagen && (
                            <p className="text-xs text-gray-500 mt-1">📎 {imagen.name}</p>
                        )}
                    </div>
                )}

                {/* Campo de PDF (plantilla A) */}
                {form.plantilla === 'pdf' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Archivo PDF <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="file"
                            accept="application/pdf"
                            required
                            onChange={(e) => setArchivo(e.target.files[0])}
                            className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4
                         file:rounded-lg file:border-0 file:text-sm file:font-medium
                         file:bg-red-50 file:text-red-700 hover:file:bg-red-100
                         border border-gray-300 rounded-lg cursor-pointer"
                        />
                        {archivo && (
                            <p className="text-xs text-gray-500 mt-1">📎 {archivo.name}</p>
                        )}
                    </div>
                )}

                {/* Mensaje de estado */}
                {status.msg && (
                    <p className={`text-sm px-3 py-2 rounded-lg border ${status.tipo === 'ok'
                            ? 'text-green-700 bg-green-50 border-green-200'
                            : 'text-red-600 bg-red-50 border-red-200'
                        }`}>
                        {status.msg}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-600 hover:bg-brand-700 active:bg-brand-800 disabled:opacity-60
                     text-white font-semibold py-3 rounded-xl transition-colors duration-150 text-base"
                >
                    {loading ? 'Publicando...' : 'Publicar Noticia'}
                </button>
            </form>
        </section>
    );
}
