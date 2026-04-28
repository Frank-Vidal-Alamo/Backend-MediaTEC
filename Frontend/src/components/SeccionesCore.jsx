import {
  Microscope, Award, ClipboardList, Clock,
  Heart, Baby, Stethoscope, FlaskConical, Eye,
  CalendarPlus, ArrowRight,
} from "lucide-react";

/* ── Por qué elegirnos ── */
const PILARES = [
  {
    icono: <Microscope size={32} aria-hidden="true" />,
    titulo: "Tecnología de Punta",
    descripcion: "Equipamiento de última generación para diagnósticos precisos y tratamientos mínimamente invasivos.",
  },
  {
    icono: <Award size={32} aria-hidden="true" />,
    titulo: "Especialistas Certificados",
    descripcion: "Médicos formados en las mejores instituciones nacionales e internacionales.",
  },
  {
    icono: <ClipboardList size={32} aria-hidden="true" />,
    titulo: "Atención Integral",
    descripcion: "Seguimiento continuo y personalizado en cada etapa de su recuperación.",
  },
  {
    icono: <Clock size={32} aria-hidden="true" />,
    titulo: "Atención 24/7",
    descripcion: "Disponibles para emergencias y consultas urgentes en cualquier momento.",
  },
];

export function PorQueElegirnos() {
  return (
    <section id="nosotros" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="etiqueta-seccion mb-3">Nuestros Pilares</p>
          <h2 className="titulo-seccion mb-4">Por qué elegir ValCare</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Redefiniendo el estándar del cuidado médico con calidad y calidez.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILARES.map((p, i) => (
            <div
              key={i}
              className="tarjeta p-8 group hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 text-blue-700 dark:text-blue-400 group-hover:bg-blue-700 dark:group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {p.icono}
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
                {p.titulo}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {p.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Especialidades ── */
const ESPECIALIDADES = [
  { icono: <Heart size={26} />,       nombre: "Cardiología",      color: "text-red-500",     bg: "bg-red-50 dark:bg-red-900/20" },
  { icono: <Baby size={26} />,        nombre: "Pediatría",        color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
  { icono: <Eye size={26} />,         nombre: "Oftalmología",     color: "text-violet-600",  bg: "bg-violet-50 dark:bg-violet-900/20" },
  { icono: <Stethoscope size={26} />, nombre: "Medicina General", color: "text-blue-600",    bg: "bg-blue-50 dark:bg-blue-900/20" },
  { icono: <FlaskConical size={26} />,nombre: "Laboratorio",      color: "text-amber-600",   bg: "bg-amber-50 dark:bg-amber-900/20" },
];

export function Especialidades() {
  return (
    <section id="especialidades" className="py-24 bg-slate-50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div>
            <p className="etiqueta-seccion mb-3">Servicios Médicos</p>
            <h2 className="titulo-seccion">Nuestras Especialidades</h2>
          </div>
          <a href="#citas" className="btn-secundario flex items-center gap-2 shrink-0">
            Ver todas <ArrowRight size={16} />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {ESPECIALIDADES.map((e, i) => (
            <div
              key={i}
              className="tarjeta p-7 group hover:shadow-lg dark:hover:border-slate-600 cursor-pointer"
            >
              <div className={`w-12 h-12 ${e.bg} ${e.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                {e.icono}
              </div>
              <h4 className="font-display font-bold text-slate-900 dark:text-white text-base mb-2">
                {e.nombre}
              </h4>
              <span className={`${e.color} text-xs font-bold flex items-center gap-1 mt-4`}>
                Ver más <ArrowRight size={12} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Staff Médico ── */
const MEDICOS = [
  {
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3ledZzLKf5cUjb1IjKWe9aZl5FzzIee_4qNywqDoCBigYrfvhciF_NvJanU1kKPc9F9Z4lAqW8bVmipdaG0tDY3mPQhGSmwdQC4sIRHPncMSwBscGzUyRVASELrHNhAfAdDp9EAa82DGh4L_34BjDTiuftVDYU7vCMKC8k1QEbgYH6I4y_PS8VAXkCJnLO7ajd967FU7LbKI1c3QzcIAcbnByI3Gdpy-GhQuod1evBiDczRQdghqrh7kz2SvXuXZER1HFbWnOZ0mL",
    alt: "Dra. Elena Valdivia, Cardióloga",
    especialidad: "CARDIOLOGÍA",
    nombre: "Dra. Elena Valdivia",
    descripcion: "Harvard Medical School Alumna",
  },
  {
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJc9sV5BPElbzh5hmhpzKpP-JxGHFTjOAgZvTKiDymfOJKR4WK0oFWn0VxmPiQ6HQrmDK0rpJ5pk6MhvST3ygihJT3BSVDxfth180F9fvq7uxLKVCLrTyFIKfVmnCsc8X7NxdUpCnuZ8I_ODatirymRYcI2UQ0VYByo5zkzEJY0RwuEKPVEHzhHs9OidThkw42dJBY8SWPw_VKLRcEF4qL0gX7E1_J8JZezCpiZRvfpz7YuiziOZ9-R_Adic1KRhaQaV2xhjN6Y4g7",
    alt: "Dr. Carlos Mendoza, Neurólogo",
    especialidad: "NEUROLOGÍA",
    nombre: "Dr. Carlos Mendoza",
    descripcion: "Especialista en Neurocirugía",
  },
  {
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5vucfL4Mmcy98AqMmwf7ry7OcCmJdqsOveb9u3k1mRkPGG8IODVn_GgaamnQ6Bj_iXBmAf1NiUx-RCfhqhVONIjJ553RTTKnnZ4VT7VEhZCVhRxDjgRtAqE_qizUhbr0StfUW5budED11OvOLOmEkr2YJhCHCV0c8NEtqSXWtDfFeYF-eM6kRYSvllAtpX-wDgN6Ja6IDZIY9JDnN2CNS7C0A6dKbn7ed3jPrivCV0R8be2LxMnHL6lYn9Bwy4bchwnokTTN8csJt",
    alt: "Dra. Sofía Castro, Pediatra",
    especialidad: "PEDIATRÍA",
    nombre: "Dra. Sofía Castro",
    descripcion: "Experta en Desarrollo Infantil",
  },
  {
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuCukaIXXGpKNY4abmLU3U_p7FVvfuos59eaj5sTNIYZKQSoLaBBvwWi37Q5Nf9xyx-LRkxHynnvUk3Qn0DTWIDT11J41pSeaTN11gblL9hK8RgvgKdAfO7F1SyEiFOwWQ2dhtToYvwc3Z4ghPf2GQn04G6gwrsy7CFv3EScPB2BoHv6C8i8PH8Qa1LC4b-CyNWTzqp6VQtz58TCmTIeCTlgW9cgtF69AGfi_496w1K817QjqUjUMGjwZLIBNibiTrDZtByy94gkxW0",
    alt: "Dr. Ricardo Palma, Ginecólogo",
    especialidad: "GINECOLOGÍA",
    nombre: "Dr. Ricardo Palma",
    descripcion: "Maternidad y Fertilidad",
  },
];

export function StaffMedico({ onAbrirCita }) {
  return (
    <section id="staff" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-5">
        <div className="mb-14">
          <p className="etiqueta-seccion mb-3">Liderazgo Clínico</p>
          <h2 className="titulo-seccion mb-4">Nuestros Especialistas</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-xl">
            Los mejores profesionales, dedicados a transformar vidas a través de la medicina.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {MEDICOS.map((m, i) => (
            <div key={i} className="tarjeta overflow-hidden group hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300">
              <div className="aspect-[4/5] overflow-hidden">
                {/* Imágenes en color original — sin grayscale */}
                <img
                  src={m.imagen}
                  alt={m.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="text-emerald-600 dark:text-emerald-400 font-bold text-xs tracking-widest mb-2">
                  {m.especialidad}
                </div>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-lg mb-1">
                  {m.nombre}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                  {m.descripcion}
                </p>
                <button
                  onClick={onAbrirCita}
                  className="w-full btn-secundario flex items-center justify-center gap-2 text-sm py-2.5"
                >
                  <CalendarPlus size={16} aria-hidden="true" />
                  Reservar Cita
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
