// Header.jsx — Barra de navegación principal
export default function Header({ isLoggedIn, onLoginClick, onLogout }) {
    return (
        <header className="bg-brand-900 text-white shadow-lg sticky top-0 z-40">
            <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo / Título */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center font-bold text-sm">
                        FLA
                    </div>
                    <span className="font-semibold text-base tracking-wide">CMS</span>
                </div>

                {/* Botón Admin */}
                {isLoggedIn ? (
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-blue-300 hidden sm:inline">admin</span>
                        <button
                            onClick={onLogout}
                            className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-sm font-medium
                         px-4 py-2 rounded-lg transition-colors duration-150"
                        >
                            Salir
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={onLoginClick}
                        className="bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white text-sm font-medium
                       px-4 py-2 rounded-lg transition-colors duration-150"
                    >
                        Admin
                    </button>
                )}
            </div>
        </header>
    );
}
