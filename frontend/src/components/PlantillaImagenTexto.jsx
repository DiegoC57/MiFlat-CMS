// PlantillaImagenTexto.jsx — Plantilla B: Card imagen full-width + texto
const API = 'http://localhost:5000';

export default function PlantillaImagenTexto({ noticia }) {
    const imgUrl = noticia.imagenURL ? `${API}${noticia.imagenURL}` : null;

    return (
        <article className="card-enter bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Imagen full-width */}
            {imgUrl ? (
                <img
                    src={imgUrl}
                    alt={noticia.titulo}
                    className="w-full object-cover max-h-64"
                    loading="lazy"
                />
            ) : (
                <div className="w-full h-36 bg-gray-100 flex items-center justify-center text-gray-300 text-4xl">
                    🖼
                </div>
            )}

            {/* Contenido */}
            <div className="p-4 space-y-2">
                <span className="inline-block text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full uppercase tracking-wide">
                    Noticia
                </span>
                <h2 className="text-lg font-bold text-gray-900 leading-snug">{noticia.titulo}</h2>
                {noticia.contenido && (
                    <p className="text-gray-600 text-sm leading-relaxed">{noticia.contenido}</p>
                )}
                {noticia.fecha && (
                    <p className="text-xs text-gray-400 pt-1">
                        {new Date(noticia.fecha).toLocaleDateString('es-BO', {
                            day: 'numeric', month: 'long', year: 'numeric'
                        })}
                    </p>
                )}
            </div>
        </article>
    );
}
