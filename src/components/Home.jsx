"use client";

import Image from "next/image";
import {
  FaReact,
  FaMapMarkerAlt,
  FaArrowRight,
  FaEnvelope,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
} from "react-icons/si";

import erickImage from "@/assets/ERICK.png";

export default function Home({ language = "es" }) {
  const isEnglish = language === "en";

  const content = {
    greeting: isEnglish ? "HELLO, I'M" : "HOLA, SOY",
    role: isEnglish ? "Web Developer" : "Desarrollador Web",
    description: isEnglish
      ? "Software Engineering Professional with AI. I am passionate about developing modern, functional and responsive web applications."
      : "Profesional Técnico en Ingeniería de Software con IA. Me apasiona desarrollar aplicaciones web modernas, funcionales y responsivas.",
    projects: isEnglish ? "View my projects" : "Ver mis proyectos",
    contact: isEnglish ? "Contact me" : "Contáctame",
    location: "Piura, Perú",
    scroll: isEnglish ? "Scroll to explore" : "Desliza para explorar",
  };

  const technologies = [
    { name: "React", icon: <FaReact />, color: "text-cyan-400" },
    { name: "Next.js", icon: <SiNextdotjs />, color: "text-white" },
    { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-400" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-cyan-400" },
    { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-blue-300" },
  ];

  return (
    <section
      id="home"
      className="relative isolate min-h-screen w-full overflow-hidden bg-[#050711] text-white"
    >
      {/* FONDO AMBIENTAL */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-700/10 blur-[130px]" />

        <div className="absolute right-0 top-20 h-[600px] w-[600px] rounded-full bg-purple-700/15 blur-[150px]" />

        <div className="absolute bottom-0 right-[25%] h-[300px] w-[300px] rounded-full bg-blue-600/10 blur-[120px]" />

        {/* Símbolo de código */}
        <span className="absolute right-[8%] top-[18%] select-none text-[150px] font-black text-white/[0.025] lg:text-[220px]">
          {"</>"}
        </span>

        {/* Líneas decorativas */}
        <div className="absolute right-[5%] top-0 h-[320px] w-[3px] rotate-[32deg] bg-gradient-to-b from-purple-500/0 via-purple-500/20 to-transparent" />

        <div className="absolute right-[9%] top-0 h-[260px] w-[35px] rotate-[32deg] bg-purple-600/[0.07]" />

        {/* Aro decorativo detrás del retrato */}
        <div className="absolute right-[5%] top-[24%] h-[420px] w-[420px] rounded-full border-[35px] border-blue-600/20 lg:right-[8%] lg:h-[520px] lg:w-[520px]" />

        <div className="absolute right-[7%] top-[27%] h-[380px] w-[380px] rounded-full border border-purple-500/20 lg:right-[10%] lg:h-[470px] lg:w-[470px]" />

        {/* Geometría inferior izquierda */}
        <div className="absolute bottom-0 left-0 h-32 w-32 bg-blue-900/20 [clip-path:polygon(0_0,100%_100%,0_100%)]" />
      </div>

      {/* CONTENIDO */}
      <div className="relative mx-auto grid min-h-screen max-w-[1400px] grid-cols-1 items-center px-6 pb-24 pt-32 md:px-10 lg:grid-cols-[52%_48%] lg:px-12 lg:pb-16 lg:pt-24">
        {/* COLUMNA IZQUIERDA */}
        <div className="relative z-20 flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* SALUDO */}
          <div className="mb-5 flex items-center gap-4">
            <span className="text-sm font-semibold tracking-[0.35em] text-indigo-300">
              {content.greeting}
            </span>
            <span className="h-px w-24 bg-gradient-to-r from-indigo-300/70 to-transparent" />
          </div>

          {/* NOMBRE */}
          <h1 className="whitespace-nowrap text-[clamp(2.6rem,5.2vw,5rem)] font-extrabold leading-none tracking-[-0.055em]">
            <span className="text-white">Erick </span>
            <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Ricardo.
            </span>
          </h1>

          {/* PROFESIÓN */}
          <h2 className="mt-4 text-[clamp(1.8rem,3.5vw,2.6rem)] font-extrabold leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-purple-500 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
              {content.role}
            </span>
          </h2>

          {/* DESCRIPCIÓN */}
          <p className="mt-5 max-w-[560px] text-base leading-[1.55] text-gray-300 md:text-[17px]">
            {content.description}
          </p>

          {/* BOTONES */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-purple-500/30"
            >
              <FaArrowRight className="text-base transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contacto"
              className="inline-flex items-center gap-3 rounded-full border border-indigo-300/80 bg-black/20 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-indigo-500/10"
            >
              <FaEnvelope className="text-lg" />
              {content.contact}
            </a>
          </div>

          {/* TECNOLOGÍAS */}
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                title={tech.name}
                className="flex h-[48px] w-[48px] items-center justify-center rounded-xl border border-white/[0.08] bg-[#111827]/80 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-500/10"
              >
                <span className={`text-[27px] ${tech.color}`}>{tech.icon}</span>
              </div>
            ))}
          </div>

          {/* UBICACIÓN */}
          <div className="mt-8 flex w-full max-w-[420px] items-center gap-3 lg:max-w-[360px]">
            <FaMapMarkerAlt className="shrink-0 text-xl text-blue-500" />

            <span className="whitespace-nowrap text-sm text-gray-300">
              {content.location}
            </span>

            <span className="h-px flex-1 bg-gradient-to-r from-gray-500/70 to-transparent" />
          </div>
        </div>

        {/* COLUMNA DERECHA: FOTOGRAFÍA */}
        <div className="relative hidden h-full min-h-[650px] lg:block">
          {/* ILUMINACIÓN */}
          <div className="absolute bottom-[12%] left-[12%] h-[420px] w-[420px] rounded-full bg-blue-600/25 blur-[100px]" />

          <div className="absolute bottom-[15%] right-[5%] h-[350px] w-[350px] rounded-full bg-purple-600/25 blur-[110px]" />

          {/* FOTOGRAFÍA */}
          <div className="absolute inset-x-[-8%] bottom-0 top-[2%] z-10">
            <Image
              src={erickImage}
              alt="Erick Ricardo - Desarrollador Web"
              fill
              priority
              quality={100}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain object-bottom"
            />
          </div>

          {/* FIGURAS GEOMÉTRICAS INFERIORES */}
          <div className="absolute bottom-0 right-[-12%] z-20 h-20 w-64 bg-gradient-to-r from-blue-600 to-purple-600 [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]" />

          <div className="absolute bottom-0 right-[-12%] z-20 h-10 w-52 translate-y-[-28px] bg-gradient-to-r from-blue-500 to-purple-600 [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]" />
        </div>
      </div>

      {/* FOTOGRAFÍA PARA MÓVIL */}
      <div className="relative mx-auto h-[390px] w-full max-w-[500px] lg:hidden">
        <div className="absolute inset-0 rounded-full bg-blue-600/10 blur-[100px]" />
        <Image
          src={erickImage}
          alt="Erick Ricardo"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* INDICADOR DE SCROLL */}
      <a
        href="#proyectos"
        aria-label={content.scroll}
        className="absolute bottom-5 left-1/2 z-30 hidden w-[420px] -translate-x-1/2 cursor-pointer items-center justify-center gap-6 lg:flex"
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gray-500/50" />

        <div className="group flex flex-col items-center gap-2">
          <div className="flex h-9 w-5 items-center justify-center rounded-full border border-indigo-400/80 transition-colors group-hover:border-sky-400">
            <span className="h-2 w-1 animate-bounce rounded-full bg-indigo-400" />
          </div>

          <span className="whitespace-nowrap text-[10px] tracking-[0.25em] text-gray-400 transition-colors group-hover:text-sky-400">
            {content.scroll}
          </span>
        </div>

        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gray-500/50" />
      </a>
    </section>
  );
}
