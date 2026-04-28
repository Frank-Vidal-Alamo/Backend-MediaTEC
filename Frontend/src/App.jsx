import { useState } from 'react'
import Encabezado from "./components/Encabezado";
import Hero from "./components/Hero";
import { PorQueElegirnos, Especialidades, StaffMedico } from "./components/SeccionesCore";
import PieDePagina from "./components/PieDePagina";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-fondo)] text-[var(--color-texto)] antialiased">
      <Encabezado onAbrirPortal={() => setPortalAbierto(true)} />

      <main className="pt-20">
        <Hero onAbrirCita={() => setCitaAbierta(true)} />
                <PorQueElegirnos />
                <Especialidades />
                <StaffMedico onAbrirCita={() => setCitaAbierta(true)} />
        
      </main>

      <PieDePagina />

      
      <div className="flex items-center justify-center min-h-screen flex-col gap-4">
        <h1 className="font-display text-4xl font-bold text-blue-700 dark:text-blue-400">
          ValCare — Base lista ✅
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Módulo 1 instalado correctamente. Continúa con el Módulo 2.
        </p>
      </div>
    </div>
  );
}
