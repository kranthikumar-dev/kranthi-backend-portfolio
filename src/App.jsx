import React, { useState } from "react";
import { motion } from "framer-motion";
// Using simple SVG icons instead of lucide-react (fix build issue)

const projects = [
  {
    title: "Food Delivery Backend API",
    desc: "Role-based auth, order workflow, scalable API design",
    link: "https://github.com/kranthikumar-dev/food-app-backend",
    live: "https://food-app-backend-u3j1.onrender.com",
  },
  {
    title: "Project Management API",
    desc: "Task, team, project system with modular architecture",
    link: "https://github.com/kranthikumar-dev/-Project-Management-Backend-API",
    live: "",
  },
  {
    title: "Grocery Backend API",
    desc: "JWT auth, cart system, email verification",
    link: "https://github.com/kranthikumar-dev/mern-grocery-backend",
    live: "",
  },
];

export default function Portfolio() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now: frontend only. Replace with EmailJS / backend API later
    console.log(form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-black text-white font-sans">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center p-6 border-b border-gray-800 sticky top-0 bg-black/70 backdrop-blur z-50">
        <h1 className="font-bold text-lg">Kranthi Kumar</h1>
        <div className="hidden md:flex gap-6 text-sm">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#system">System Design</a>
          <a href="#api">API</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="py-28 px-6 text-center max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Backend Engineer
          <br />
          <span className="text-gray-400">Who Builds Real Systems</span>
        </motion.h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          I design scalable backend architectures, secure APIs, and
          production-ready systems using Node.js, Express, PostgreSQL, and
          MongoDB.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <a
            href="#projects"
            className="bg-white text-black px-6 py-3 rounded-lg"
          >
            Projects
          </a>
          <a href="#contact" className="border px-6 py-3 rounded-lg">
            Contact
          </a>
          <a
            href="/Kranthi Kumar _ Backend Developer.pdf"
            className="border px-6 py-3 rounded-lg"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">About</h2>
        <p className="text-gray-400 leading-relaxed">
          Backend Developer focused on designing secure, scalable, and
          high-performance APIs. Experienced in Node.js, Express, PostgreSQL,
          and MongoDB, with a solid understanding of system architecture and
          database design. Previously worked as a Field Engineer for over 4
          years, developing strong debugging skills and a practical, real-world
          approach to solving complex technical problems.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 px-6 bg-gray-950">
        <h2 className="text-3xl font-semibold mb-10 text-center">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <div
              key={i}
              className="p-6 bg-black border border-gray-800 rounded-xl"
            >
              <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
              <div className="flex gap-3 text-sm">
                <a href={p.link} target="_blank" className="text-blue-400">
                  Code
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" className="text-green-400">
                    Live API
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SYSTEM DESIGN */}
      <section id="system" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">System Design Thinking</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 border border-gray-800 rounded-xl">
            <h3 className="font-semibold mb-2">Authentication Flow</h3>
            <p className="text-gray-400 text-sm">
              JWT auth, middleware protection, RBAC
            </p>
          </div>

          <div className="p-6 border border-gray-800 rounded-xl">
            <h3 className="font-semibold mb-2">API Architecture</h3>
            <p className="text-gray-400 text-sm">
              Controllers → Services → Routes → Middleware
            </p>
          </div>

          <div className="p-6 border border-gray-800 rounded-xl">
            <h3 className="font-semibold mb-2">Database Design</h3>
            <p className="text-gray-400 text-sm">
              Optimized schemas for scalability
            </p>
          </div>

          <div className="p-6 border border-gray-800 rounded-xl">
            <h3 className="font-semibold mb-2">Security</h3>
            <p className="text-gray-400 text-sm">
              Validation, hashing, protected routes
            </p>
          </div>
        </div>
      </section>

      {/* API PLAYGROUND */}
      <section id="api" className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">API Playground</h2>

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 space-y-6">
          {/* REGISTER API */}
          <div>
            <h3 className="text-lg font-semibold mb-2 text-white">
              Register API
            </h3>
            <pre className="text-green-400 text-sm overflow-x-auto">
              {`POST /api/v1/auth/register
Host: https://food-app-backend-u3j1.onrender.com
Content-Type: application/json

{
  "userName": "kc1122",
  "email": "kc1122@gmail.com",
  "password": "12345678",
  "phone": "9191919191",
  "address": ["hyderabad", "india"],
  "answer": "cricket"
}`}
            </pre>
          </div>

          {/* LOGIN API */}
          <div>
            <h3 className="text-lg font-semibold mb-2 text-white">Login API</h3>
            <pre className="text-green-400 text-sm overflow-x-auto">
              {`POST /api/v1/auth/login
Host: https://food-app-backend-u3j1.onrender.com
Content-Type: application/json

{
  "email": "kc1122@gmail.com",
  "password": "12345678"
}`}
            </pre>
          </div>

          {/* NOTE */}
          <p className="text-gray-400 text-sm">
            Live API:
            <a
              href="https://food-app-backend-u3j1.onrender.com"
              target="_blank"
              className="text-white underline ml-2"
            >
              https://food-app-backend-u3j1.onrender.com
            </a>
          </p>
        </div>
      </section>

      {/* CONTACT WITH FORM + SOCIALS */}
      <section
        id="contact"
        className="py-24 px-6 text-center max-w-4xl mx-auto"
      >
        <h2 className="text-3xl font-semibold mb-4">Contact</h2>
        <p className="text-gray-400 mb-8">Open to Backend Developer roles</p>

        {/* Social Links */}
        <div className="flex justify-center gap-8 mb-10 text-gray-400">
          <a
            href="https://github.com/kranthikumar-dev"
            target="_blank"
            className="hover:text-white transition transform hover:scale-110"
            title="GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.387.6.113.793-.262.793-.582 0-.287-.01-1.046-.015-2.052-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.083-.729.083-.729 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.469-2.382 1.236-3.222-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.49 11.49 0 013.003-.403c1.018.005 2.042.138 3.003.403 2.29-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.912 1.235 3.222 0 4.61-2.804 5.625-5.475 5.921.43.37.814 1.102.814 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.192.699.8.58C20.565 21.796 24 17.297 24 12c0-6.63-5.373-12-12-12z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/kranthi-kumar-backend-developer/"
            target="_blank"
            className="hover:text-white transition transform hover:scale-110"
            title="LinkedIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.54a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM20.45 20.45h-3.56v-5.56c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.65-1.85 3.39-1.85 3.63 0 4.3 2.39 4.3 5.5v6.24z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/kranthi.devx/"
            target="_blank"
            className="hover:text-white transition transform hover:scale-110"
            title="Instagram"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M7.75 2C4.13 2 2 4.13 2 7.75v8.5C2 19.87 4.13 22 7.75 22h8.5C19.87 22 22 19.87 22 16.25v-8.5C22 4.13 19.87 2 16.25 2h-8.5zm0 2h8.5C18.21 4 20 5.79 20 7.75v8.5c0 1.96-1.79 3.75-3.75 3.75h-8.5C5.79 20 4 18.21 4 16.25v-8.5C4 5.79 5.79 4 7.75 4zm8.75 1.5a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
            </svg>
          </a>

          <a
            href="https://wa.me/919581155943"
            target="_blank"
            className="hover:text-white transition transform hover:scale-110"
            title="WhatsApp"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20.52 3.48A11.92 11.92 0 0012.03 0C5.39 0 .01 5.38.01 12c0 2.11.55 4.18 1.59 6.02L0 24l6.14-1.6A11.94 11.94 0 0012.03 24c6.63 0 12-5.38 12-12 0-3.2-1.25-6.21-3.51-8.52zM12.03 22a9.93 9.93 0 01-5.07-1.39l-.36-.21-3.64.95.97-3.55-.23-.37A9.94 9.94 0 1122 12c0 5.52-4.48 10-9.97 10zm5.45-7.27c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.79-1.5-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
            </svg>
          </a>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-800"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-800"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            required
            rows="5"
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-800"
          />

          <button
            type="submit"
            className="bg-white text-black px-6 py-3 rounded-lg w-full"
          >
            Send Message
          </button>

          {submitted && (
            <p className="text-green-400 text-sm mt-2">
              Message sent (demo mode)
            </p>
          )}
        </form>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 border-t border-gray-800 text-gray-500 text-sm">
        © {new Date().getFullYear()} Kranthi Kumar — Backend Developer
      </footer>
    </div>
  );
}
