// PlantillaTexto.jsx — Plantilla C: Artículo de texto puro, tipografía limpia
export default function PlantillaTexto({ noticia }) {
    return (
        <article className="card-enter bg-white rounded-2xl shadow-sm border border-l-4 border-l-brand-500 border-gray-100 p-5 space-y-2">
            <span className="inline-block text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full uppercase tracking-wide">
                Comunicado
            </span>
            <h2 className="text-xl font-bold text-gray-900 leading-snug">{noticia.titulo}</h2>
            {noticia.contenido && (
                <p className="text-gray-700 text-base leading-relaxed">{noticia.contenido}</p>
            )}
            {noticia.fecha && (
                <p className="text-xs text-gray-400 pt-1">
                    {new Date(noticia.fecha).toLocaleDateString('es-BO', {
                        day: 'numeric', month: 'long', year: 'numeric'
                    })}
                </p>
            )}
        </article>
    );
}
