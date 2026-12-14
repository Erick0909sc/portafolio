"use client";

import { motion } from "framer-motion";
import data from "@/data/info";
import Image from "next/image";

export default function Skills({ language = "es" }) {
  const { skills } = data;
  const isEnglish = language === "en";

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#050711] px-6 py-24 text-white md:px-10"
    >
      {/* Luces ambientales */}
      <div className="pointer-events-none absolute left-1/4 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Encabezado */}
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.35em] text-indigo-300">
            {isEnglish ? "MY EXPERTISE" : "MIS CONOCIMIENTOS"}
          </p>

          <h2 className="text-4xl font-extrabold md:text-5xl">
            {isEnglish ? "Technologies I " : "Tecnologías que "}
            <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              {isEnglish ? "use." : "utilizo."}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 md:text-lg">
            {isEnglish
              ? "Tools and technologies I use to build modern, functional and responsive web applications."
              : "Herramientas y tecnologías que utilizo para desarrollar aplicaciones web modernas, funcionales y responsivas."}
          </p>
        </motion.div>

        {/* Tecnologías */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {skills?.map((skill, index) => (
            <motion.div
              key={skill.nombre}
              className="group flex min-h-[170px] flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0B1222]/90 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-[#101B31] hover:shadow-lg hover:shadow-blue-900/20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-white/[0.04] p-3 transition-all duration-300 group-hover:bg-blue-500/10">
                <Image
                  src={skill.imagen}
                  alt={skill.nombre}
                  width={64}
                  height={64}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <p className="mt-4 text-center text-base font-semibold text-gray-300 transition-colors group-hover:text-sky-400">
                {skill.nombre}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
