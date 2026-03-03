// NoticiaCard.jsx — Router de plantillas: elige qué componente renderizar según noticia.plantilla
import PlantillaPDF from './PlantillaPDF';
import PlantillaImagenTexto from './PlantillaImagenTexto';
import PlantillaTexto from './PlantillaTexto';

export default function NoticiaCard({ noticia, token, onEliminar }) {
    const renderPlantilla = () => {
        switch (noticia.plantilla) {
            case 'pdf': return <PlantillaPDF noticia={noticia} />;
            case 'imagen-texto': return <PlantillaImagenTexto noticia={noticia} />;
            case 'texto': return <PlantillaTexto noticia={noticia} />;
            default: return <PlantillaTexto noticia={noticia} />;
        }
    };

    return (
        <div className="relative">
            {renderPlantilla()}

            {/* Botón eliminar — solo visible para admin */}
            {token && (
                <button
                    onClick={() => onEliminar(noticia.id)}
                    title="Eliminar noticia"
                    className="absolute top-3 right-3 w-7 h-7 bg-red-100 hover:bg-red-200 text-red-600
                     rounded-full flex items-center justify-center text-sm transition-colors duration-150
                     touch-manipulation z-10"
                    aria-label="Eliminar noticia"
                >
                    ×
                </button>
            )}
        </div>
    );
}
