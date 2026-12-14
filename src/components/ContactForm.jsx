"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { motion } from "framer-motion";
import {
  Linkedin,
  Github,
  Mail,
  Send,
  User,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

export default function ContactForm({ language = "es" }) {
  const isEnglish = language === "en";

  const initialValues = {
    name: "",
    email: "",
    message: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, isEnglish ? "At least 3 characters" : "Mínimo 3 caracteres")
      .required(isEnglish ? "Name is required" : "Nombre requerido"),

    email: Yup.string()
      .email(isEnglish ? "Invalid email" : "Email inválido")
      .required(isEnglish ? "Email is required" : "Email requerido"),

    message: Yup.string()
      .min(10, isEnglish ? "At least 10 characters" : "Mínimo 10 caracteres")
      .required(isEnglish ? "Message is required" : "Mensaje requerido"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(
          isEnglish
            ? "Message sent successfully!"
            : "¡Mensaje enviado con éxito!",
        );
        resetForm();
      } else {
        toast.error(
          (isEnglish ? "Error: " : "Error: ") +
            (data.error ||
              (isEnglish
                ? "Could not send message"
                : "No se pudo enviar el mensaje")),
        );
      }
    } catch (error) {
      toast.error(
        isEnglish
          ? "Error sending the message."
          : "Error al enviar el mensaje.",
      );
    }
  };

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#050711] px-6 py-24 text-white md:px-10"
    >
      {/* Luces ambientales */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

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
            {isEnglish ? "LET'S TALK" : "HABLEMOS"}
          </p>

          <h2 className="text-4xl font-extrabold md:text-5xl">
            {isEnglish ? "Contact " : "Contácta"}
            <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              {isEnglish ? "Me." : "me."}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            {isEnglish
              ? "I am open to new professional opportunities, collaborations and interesting projects. If you have an idea or would like to work together, feel free to get in touch."
              : "Estoy abierto a nuevas oportunidades profesionales, colaboraciones y proyectos interesantes. Si tienes una propuesta o te gustaría trabajar conmigo, no dudes en escribirme."}
          </p>
        </motion.div>

        {/* Contenido principal */}
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Información de contacto */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="mb-4 text-2xl font-bold">
                {isEnglish
                  ? "Let's build something together."
                  : "Construyamos algo juntos."}
              </h3>

              <p className="leading-7 text-gray-400">
                {isEnglish
                  ? "I enjoy turning ideas into functional and well-designed web experiences. I would be glad to hear about your project."
                  : "Me gusta convertir ideas en experiencias web funcionales y bien diseñadas. Estaré encantado de conocer más sobre tu proyecto."}
              </p>
            </div>

            {/* Redes sociales */}
            <div className="space-y-4">
              <a
                href="https://www.linkedin.com/in/erick-inga-calle/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0B1222]/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-[#101B31]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                  <Linkedin size={25} />
                </div>

                <div className="flex-1">
                  <p className="font-semibold text-white">LinkedIn</p>
                  <p className="text-sm text-gray-500">
                    {isEnglish ? "Professional profile" : "Perfil profesional"}
                  </p>
                </div>

                <ArrowUpRight className="text-gray-500 transition-colors group-hover:text-sky-400" />
              </a>

              <a
                href="https://github.com/Erick0909sc"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0B1222]/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-[#101B31]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500/20">
                  <Github size={25} />
                </div>

                <div className="flex-1">
                  <p className="font-semibold text-white">GitHub</p>
                  <p className="text-sm text-gray-500">
                    {isEnglish
                      ? "My projects and code"
                      : "Mis proyectos y código"}
                  </p>
                </div>

                <ArrowUpRight className="text-gray-500 transition-colors group-hover:text-purple-400" />
              </a>
            </div>
          </motion.div>

          {/* Formulario */}
          <motion.div
            className="rounded-2xl border border-white/[0.08] bg-[#0B1222]/90 p-6 shadow-2xl shadow-blue-950/20 sm:p-9"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white">
                {isEnglish ? "Send me a message" : "Envíame un mensaje"}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {isEnglish
                  ? "Fill out the form and I will get back to you."
                  : "Completa el formulario y me pondré en contacto contigo."}
              </p>
            </div>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-6">
                  {/* Nombre */}
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-gray-300"
                      htmlFor="name"
                    >
                      {isEnglish ? "Full name" : "Nombre completo"}
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <Field
                        id="name"
                        name="name"
                        type="text"
                        placeholder={isEnglish ? "Your name" : "Tu nombre"}
                        className="w-full rounded-xl border border-white/10 bg-[#050B18] py-3.5 pl-12 pr-4 text-white outline-none transition-all placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                      />
                    </div>

                    <ErrorMessage
                      name="name"
                      component="p"
                      className="mt-2 text-sm text-red-400"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-gray-300"
                      htmlFor="email"
                    >
                      Email
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <Field
                        id="email"
                        name="email"
                        type="email"
                        placeholder={
                          isEnglish ? "Your email" : "Tu correo electrónico"
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#050B18] py-3.5 pl-12 pr-4 text-white outline-none transition-all placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                      />
                    </div>

                    <ErrorMessage
                      name="email"
                      component="p"
                      className="mt-2 text-sm text-red-400"
                    />
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-gray-300"
                      htmlFor="message"
                    >
                      {isEnglish ? "Message" : "Mensaje"}
                    </label>

                    <div className="relative">
                      <MessageSquare
                        size={18}
                        className="absolute left-4 top-4 text-gray-500"
                      />

                      <Field
                        as="textarea"
                        id="message"
                        name="message"
                        rows="5"
                        placeholder={
                          isEnglish
                            ? "Tell me about your project..."
                            : "Cuéntame sobre tu proyecto..."
                        }
                        className="w-full resize-none rounded-xl border border-white/10 bg-[#050B18] py-3.5 pl-12 pr-4 text-white outline-none transition-all placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                      />
                    </div>

                    <ErrorMessage
                      name="message"
                      component="p"
                      className="mt-2 text-sm text-red-400"
                    />
                  </div>

                  {/* Botón */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition-all duration-300 hover:-translate-y-1 hover:from-blue-500 hover:to-purple-600 hover:shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting
                      ? isEnglish
                        ? "Sending..."
                        : "Enviando..."
                      : isEnglish
                        ? "Send message"
                        : "Enviar mensaje"}

                    {!isSubmitting && <Send size={18} />}
                  </button>
                </Form>
              )}
            </Formik>
          </motion.div>
        </div>

        {/* Pie de sección */}
        <div className="mt-20 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Erick Ricardo.{" "}
            {isEnglish
              ? "All rights reserved."
              : "Todos los derechos reservados."}
          </p>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </section>
  );
}
