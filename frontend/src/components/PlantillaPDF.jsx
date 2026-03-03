// PlantillaPDF.jsx — Plantilla A: Documento PDF descargable
const API = 'http://localhost:5000';

export default function PlantillaPDF({ noticia }) {
    const pdfUrl = noticia.archivoPDF
        ? `${API}${noticia.archivoPDF}`
        : null;

    return (
        <article className="card-enter bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-4">
            {/* Encabezado con icono PDF */}
            <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-2xl">
                    📄
                </div>
                <div className="flex-1 min-w-0">
                    <span className="inline-block text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full mb-1 uppercase tracking-wide">
                        Documento PDF
                    </span>
                    <h2 className="text-base font-bold text-gray-900 leading-tight line-clamp-3">
                        {noticia.titulo}
                    </h2>
                </div>
            </div>

            {/* Fecha */}
            {noticia.fecha && (
                <p className="text-xs text-gray-400">
                    {new Date(noticia.fecha).toLocaleDateString('es-BO', {
                        day: 'numeric', month: 'long', year: 'numeric'
                    })}
                </p>
            )}

            {/* Botón de descarga — grande y fácil de tocar en celular */}
            {pdfUrl ? (
                <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4
                     bg-red-600 hover:bg-red-700 active:bg-red-800 text-white
                     font-semibold text-base rounded-xl transition-colors duration-150
                     shadow-sm touch-manipulation"
                >
                    ⬇ Descargar PDF
                </a>
            ) : (
                <p className="text-sm text-gray-400 italic text-center">Archivo no disponible.</p>
            )}
        </article>
    );
}
