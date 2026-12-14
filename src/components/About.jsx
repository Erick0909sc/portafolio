
"use client";

import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCode,
  FaMapMarkerAlt,
  FaLaptopCode,
  FaDownload,
} from "react-icons/fa";

export default function About({ language = "es" }) {
  const isEnglish = language === "en";

  const details = [
    {
      icon: FaGraduationCap,
      label: isEnglish ? "Education" : "Formación",
      value: "SENATI",
      description: isEnglish
        ? "Technical Professional"
        : "Profesional Técnico",
    },
    {
      icon: FaCode,
      label: isEnglish ? "Specialization" : "Especialidad",
      value: isEnglish
        ? "Software Engineering with AI"
        : "Ingeniería de Software con IA",
      description: isEnglish
        ? "Software development"
        : "Desarrollo de software",
    },
    {
      icon: FaMapMarkerAlt,
      label: isEnglish ? "Location" : "Ubicación",
      value: "Piura, Perú",
      description: isEnglish
        ? "Available for opportunities"
        : "Abierto a oportunidades",
    },
    {
      icon: FaLaptopCode,
      label: isEnglish ? "Main focus" : "Enfoque principal",
      value: isEnglish ? "Web Development" : "Desarrollo Web",
      description: isEnglish
        ? "Modern web applications"
        : "Aplicaciones web modernas",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050711] px-6 py-24 text-white md:px-10"
    >
      {/* Luces ambientales */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Título */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-extrabold md:text-5xl">
            {isEnglish ? "About " : "Sobre "}
            <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              {isEnglish ? "Me." : "mí."}
            </span>
          </h2>
        </motion.div>

        {/* Presentación */}
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-7 text-3xl font-bold leading-tight md:text-5xl">
            {isEnglish ? "Hello! I'm " : "¡Hola! Soy "}
            <span className="bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
              Erick Ricardo.
            </span>
          </h3>

          <div className="mx-auto max-w-3xl space-y-5 text-left text-base leading-8 text-gray-400 md:text-lg md:text-justify">
            <p>
              {isEnglish
                ? "I am a Technical Professional in Software Engineering with AI, graduated from SENATI. I am passionate about web development and creating modern, functional and responsive applications."
                : "Soy Profesional Técnico en Ingeniería de Software con IA, egresado de SENATI. Me apasiona el desarrollo web y la creación de aplicaciones modernas, funcionales y responsivas."}
            </p>

            <p>
              {isEnglish
                ? "I have experience working with technologies such as Next.js, React and Tailwind CSS, as well as tools for database management and web application development. I am constantly learning and looking for opportunities to grow professionally."
                : "Tengo experiencia trabajando con tecnologías como Next.js, React y Tailwind CSS, además de herramientas para la gestión de bases de datos y el desarrollo de aplicaciones web. Me encuentro en constante aprendizaje y busco oportunidades para seguir creciendo profesionalmente."}
            </p>
          </div>

          {/* Descargar CV */}
          <div className="mt-10 flex justify-center">
            <a
              href="/CV_2026.PDF"
              download="CV_2026.PDF"
              className="relative z-20 inline-flex cursor-pointer items-center justify-center gap-3 rounded-xl border border-blue-400/40 bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 font-bold text-white shadow-xl shadow-blue-900/30 transition-all duration-300 hover:-translate-y-1 hover:from-blue-500 hover:to-purple-600 hover:shadow-blue-500/30"
            >
              <FaDownload className="text-lg" />
              {isEnglish ? "Download CV" : "Descargar CV"}
            </a>
          </div>
        </motion.div>

        {/* Información profesional */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                className="group rounded-2xl border border-white/[0.08] bg-[#0B1222]/80 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-[#101B31] hover:shadow-xl hover:shadow-blue-950/20"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-xl text-sky-400 transition-colors group-hover:bg-blue-500/20">
                  <Icon />
                </div>

                <p className="mb-2 text-sm text-gray-500">
                  {item.label}
                </p>

                <h4 className="text-lg font-bold leading-snug text-gray-100">
                  {item.value}
                </h4>

                <p className="mt-2 text-sm text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
