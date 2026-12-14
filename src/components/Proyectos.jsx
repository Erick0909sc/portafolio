"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Slider from "react-slick";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import data from "@/data/info";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Proyectos({ language = "es" }) {
  const isEnglish = language === "en";
  const { proyects } = data;

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    pauseOnHover: true,
    adaptiveHeight: false,
  };

  // Obtener texto según el idioma
  const getText = (value) => {
    if (typeof value === "object" && value !== null) {
      return value[language] || value.es || "";
    }

    return value || "";
  };

  return (
    <section
      id="proyectos"
      className="relative min-h-screen overflow-hidden bg-[#050711] px-6 py-24 text-white md:px-10"
    >
      {/* Luces ambientales */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-blue-700/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-[450px] w-[450px] rounded-full bg-purple-700/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* ENCABEZADO */}
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.35em] text-indigo-300">
            {isEnglish ? "MY WORK" : "MI TRABAJO"}
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            {isEnglish ? "Featured " : "Mis "}
            <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              {isEnglish ? "Projects." : "Proyectos."}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 md:text-lg">
            {isEnglish
              ? "A selection of projects where I have applied my knowledge and skills in web development."
              : "Una selección de proyectos en los que he aplicado mis conocimientos y habilidades en desarrollo web."}
          </p>
        </motion.div>

        {/* TARJETAS */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
          {proyects?.map((project, index) => {
            const technologies =
              project.tecnologias ||
              project.tecnologiasUsadas ||
              project.technologies ||
              [];

            const projectName = isEnglish
              ? project.nombreEn || project.nombre
              : project.nombre;

            const projectDescription = isEnglish
              ? project.descripcionEn || project.descripcion
              : project.descripcion;
            return (
              <motion.article
                key={projectName || index}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1222]/90 shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-blue-900/20"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                viewport={{ once: true, amount: 0.15 }}
              >
                {/* IMÁGENES */}
                <div className="relative h-[230px] w-full overflow-hidden bg-[#111827] sm:h-[270px]">
                  {project.imagenes?.length > 0 ? (
                    <Slider {...sliderSettings}>
                      {project.imagenes.map((image, idx) => (
                        <div key={idx}>
                          <div className="relative h-[230px] w-full sm:h-[270px]">
                            <Image
                              src={image}
                              alt={`${projectName} - ${isEnglish ? "image" : "imagen"} ${idx + 1}`}
                              fill
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                          </div>
                        </div>
                      ))}
                    </Slider>
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-500">
                      {isEnglish
                        ? "No image available"
                        : "Imagen no disponible"}
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050711]/40 via-transparent to-transparent" />
                </div>

                {/* INFORMACIÓN */}
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-sky-400">
                    {projectName}
                  </h3>

                  <p className="mt-3 line-clamp-2 min-h-[48px] text-sm leading-6 text-gray-400 md:text-base">
                    {projectDescription}
                  </p>

                  {/* TECNOLOGÍAS */}
                  <div className="mt-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
                      {isEnglish ? "Technologies" : "Tecnologías"}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {technologies.map((tech, idx) => {
                        const techName =
                          typeof tech === "string"
                            ? tech
                            : tech.nombre || tech.name;

                        return techName ? (
                          <span
                            key={`${techName}-${idx}`}
                            className="rounded-lg border border-blue-400/15 bg-blue-500/[0.08] px-3 py-1.5 text-xs font-medium text-blue-200"
                          >
                            {techName}
                          </span>
                        ) : null;
                      })}

                      {technologies.length === 0 && (
                        <span className="text-xs text-gray-500">
                          {isEnglish
                            ? "Technologies not specified"
                            : "Tecnologías por especificar"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* ENLACES */}
                  <div className="mt-auto mt-6 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-5">
                    {project.Repositorio && (
                      <a
                        href={project.Repositorio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 transition-colors hover:text-sky-400"
                      >
                        <FaGithub className="text-lg" />
                        {isEnglish ? "Source code" : "Repositorio"}
                      </a>
                    )}

                    {project.Proyecto && (
                      <a
                        href={project.Proyecto}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-purple-400"
                      >
                        {isEnglish ? "View project" : "Ver proyecto"}
                        <FaExternalLinkAlt className="text-xs" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
