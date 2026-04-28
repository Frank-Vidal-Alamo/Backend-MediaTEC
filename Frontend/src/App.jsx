import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="min-h-screen bg-[var(--color-fondo)] text-[var(--color-texto)] antialiased">
      

      <main className="pt-20">
       
      </main>

      
      <div className="flex items-center justify-center min-h-screen flex-col gap-4">
        <h1 className="font-display text-4xl font-bold text-blue-700 dark:text-blue-400">
          ValCare — Base lista 
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Módulo 1 instalado correctamente. Continúa con el Módulo 2.
        </p>
      </div>
    </div>
  )
}

export default App
