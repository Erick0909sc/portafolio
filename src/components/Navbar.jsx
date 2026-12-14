"use client";

import { useState } from "react";

export default function Navbar({ language = "es", setLanguage }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = {
    es: [
      { name: "Inicio", href: "#home" },
      { name: "Proyectos", href: "#proyectos" },
      { name: "Sobre mí", href: "#about" },
      { name: "Contacto", href: "#contacto" },
    ],
    en: [
      { name: "Home", href: "#home" },
      { name: "Projects", href: "#proyectos" },
      { name: "About me", href: "#about" },
      { name: "Contact", href: "#contacto" },
    ],
  };

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="fixed left-0 top-0 z-[999] w-full px-5 py-5 lg:px-10">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between">
        {/* LOGO */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-4xl font-bold leading-none text-transparent">
            {"</>"}
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-white">
            ERICK<span className="text-blue-500">.</span>
          </span>
        </a>

        {/* NAVEGACIÓN DESKTOP */}
        <div className="hidden items-center gap-9 lg:flex">
          {navItems[language].map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-2 text-sm font-medium transition-colors duration-300 hover:text-white ${
                index === 0 ? "text-white" : "text-gray-300"
              }`}
            >
              {item.name}

              {index === 0 && (
                <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-gradient-to-r from-blue-400 to-cyan-400" />
              )}
            </a>
          ))}
        </div>

        {/* IDIOMA Y MENÚ MÓVIL */}
        <div className="flex items-center gap-4">
          {/* SELECTOR DE IDIOMA */}
          <div className="flex items-center gap-2 rounded-full border border-indigo-400/30 bg-[#090b19]/70 px-3.5 py-2 backdrop-blur-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-indigo-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <circle cx="12" cy="12" r="9" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"
              />
            </svg>

            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <button
                onClick={() => setLanguage?.("es")}
                className={`transition-colors ${
                  language === "es"
                    ? "text-white"
                    : "text-gray-500 hover:text-white"
                }`}
              >
                ES
              </button>

              <span className="text-gray-600">/</span>

              <button
                onClick={() => setLanguage?.("en")}
                className={`transition-colors ${
                  language === "en"
                    ? "text-white"
                    : "text-gray-500 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* BOTÓN MÓVIL */}
          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition hover:bg-white/10 lg:hidden"
            aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* MENÚ MÓVIL */}
      <div
        className={`mx-auto mt-4 max-w-[1400px] overflow-hidden rounded-2xl border border-white/10 bg-[#090b19]/95 shadow-xl backdrop-blur-xl transition-all duration-300 lg:hidden ${
          isMobileMenuOpen
            ? "visible max-h-96 py-3 opacity-100"
            : "invisible max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-3">
          {navItems[language].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
