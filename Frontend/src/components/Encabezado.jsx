import { useState } from "react";
import { Menu, X, Moon, Sun, Lock } from "lucide-react";
import { usarTema } from "../context/TemaContext";

const ENLACES = [
  { etiqueta: "Nosotros",       href: "#nosotros" },
  { etiqueta: "Especialidades", href: "#especialidades" },
  { etiqueta: "Médicos",        href: "#staff" },
  { etiqueta: "Citas",          href: "#citas" },
  { etiqueta: "Contacto",       href: "#contacto" },
];

export default function Encabezado({ onAbrirPortal }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { modoOscuro, alternarTema } = usarTema();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Barra superior */}
      <div className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60 shadow-sm">
        <nav className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between gap-4">

          {/* Logo */}
          <a href="#" className="shrink-0 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Val<span className="text-blue-700 dark:text-blue-400">Care</span>
          </a>

          {/* Navegación escritorio */}
          <ul className="hidden lg:flex items-center gap-7">
            {ENLACES.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  className="text-sm font-medium text-slate-600 dark:text-slate-400
                             hover:text-blue-700 dark:hover:text-blue-300
                             transition-colors duration-150"
                >
                  {e.etiqueta}
                </a>
              </li>
            ))}
          </ul>

          {/* Acciones */}
          <div className="flex items-center gap-2">
            {/* Toggle tema */}
            <button
              onClick={alternarTema}
              aria-label={modoOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              className="w-10 h-10 flex items-center justify-center rounded-xl
                         bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300
                         hover:bg-slate-200 dark:hover:bg-slate-700
                         transition-all duration-200"
            >
              {modoOscuro
                ? <Sun size={18} aria-hidden="true" />
                : <Moon size={18} aria-hidden="true" />
              }
            </button>

            {/* Portal del Paciente */}
            <button
              onClick={onAbrirPortal}
              className="hidden md:flex items-center gap-2 btn-primario text-sm"
            >
              <Lock size={15} aria-hidden="true" />
              Portal del Paciente
            </button>

            {/* Hamburguesa móvil */}
            <button
              onClick={() => setMenuAbierto((v) => !v)}
              aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuAbierto}
              className="lg:hidden w-10 h-10 flex items-center justify-center
                         rounded-xl bg-slate-100 dark:bg-slate-800
                         text-slate-700 dark:text-slate-300"
            >
              {menuAbierto
                ? <X size={20} aria-hidden="true" />
                : <Menu size={20} aria-hidden="true" />
              }
            </button>
          </div>
        </nav>
      </div>

      {/* Menú móvil desplegable */}
      {menuAbierto && (
        <div className="lg:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-5 py-4 flex flex-col gap-1 animate-fade-up">
          {ENLACES.map((e) => (
            <a
              key={e.href}
              href={e.href}
              onClick={() => setMenuAbierto(false)}
              className="py-3 px-4 rounded-xl text-slate-700 dark:text-slate-300
                         font-medium hover:bg-slate-100 dark:hover:bg-slate-800
                         transition-colors"
            >
              {e.etiqueta}
            </a>
          ))}
          <button
            onClick={() => { onAbrirPortal?.(); setMenuAbierto(false); }}
            className="mt-2 btn-primario flex items-center justify-center gap-2"
          >
            <Lock size={15} />
            Portal del Paciente
          </button>
        </div>
      )}
    </header>
  );
}
