"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Home from "@/components/Home";
import Skills from "@/components/Skills";
import Proyectos from "@/components/Proyectos";
import About from "@/components/About";
import ContactForm from "@/components/ContactForm";

export default function Index() {
  const [language, setLanguage] = useState("es");

  return (
    <div className="min-h-screen bg-[#050711]">
      <Navbar language={language} setLanguage={setLanguage} />
      <Home language={language} />
      <Proyectos language={language} />
      <Skills language={language} />
      <About language={language} />
      <ContactForm language={language} />
    </div>
  );
}
