
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "Java",
  "React",
  "Next.js",
];

const projects = [
  {
    title: "Smart Study Planner",
    description:
      "A web application to organize study schedules, manage tasks, and improve productivity.",
    tech: "HTML • CSS • JavaScript",
  },
  {
    title: "Auto Ticket Classification",
    description:
      "An automated helpdesk system that classifies IT support tickets using ServiceNow Flow Designer.",
    tech: "ServiceNow • Flow Designer",
  },
  {
    title: "Personal Portfolio",
    description:
      "A responsive personal portfolio website to showcase my skills, education, and projects.",
    tech: "Next.js • React • Tailwind CSS",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d1a] text-white">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between border-b border-white/10 bg-[#080d1a]/95 px-6 py-5 backdrop-blur md:px-12">
        <a href="#home" className="text-2xl font-bold text-cyan-400">
          YG<span className="text-white">.</span>
        </a>

        <div className="flex flex-wrap gap-4 text-sm md:gap-7">
          {["Home", "About", "Skills", "Projects", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-cyan-400"
              >
                {item}
              </a>
            )
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="flex min-h-[85vh] flex-col items-center justify-center px-6 text-center"
      >
        <p className="mb-5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-400">
          Welcome to my personal portfolio
        </p>

        <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
          Hi, I'm
          <span className="block text-cyan-400">
            Yuvansankarraja G.
          </span>
        </h1>

        <h2 className="mt-6 text-xl text-slate-300 md:text-2xl">
          IT Student | Aspiring Web Developer
        </h2>

        <p className="mt-6 max-w-2xl leading-8 text-slate-400">
          I am passionate about technology, programming, and
          web development. I enjoy learning new technologies
          and building creative digital solutions.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-cyan-400 px-7 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-cyan-400 px-7 py-3 font-bold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="scroll-mt-24 bg-[#0d1527] px-6 py-24"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-400">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-400">
            Hello! I'm Yuvansankarraja G., an Information
            Technology student with an interest in web
            development and software technologies.
            I am developing my programming skills and
            exploring modern frameworks like React and Next.js.
            My goal is to create useful, responsive, and
            user-friendly applications.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-[#080d1a] p-6">
              <h3 className="font-bold text-cyan-400">
                Education
              </h3>
              <p className="mt-3 text-slate-400">
                Information Technology
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#080d1a] p-6">
              <h3 className="font-bold text-cyan-400">
                Career Interest
              </h3>
              <p className="mt-3 text-slate-400">
                Web Development & Software Development
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="scroll-mt-24 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-400">
            My technical abilities
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="rounded-xl border border-white/10 bg-[#0d1527] p-7 font-semibold transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="scroll-mt-24 bg-[#0d1527] px-6 py-24"
      >
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-400">
            What I have worked on
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl border border-white/10 bg-[#080d1a] p-8 text-left transition hover:-translate-y-2 hover:border-cyan-400/60"
              >
                <h3 className="text-xl font-bold text-cyan-400">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {project.description}
                </p>

                <p className="mt-6 text-sm text-cyan-300">
                  {project.tech}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="scroll-mt-24 px-6 py-24 text-center"
      >
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-400">
          Get in touch
        </p>

        <h2 className="text-3xl font-bold md:text-4xl">
          Contact <span className="text-cyan-400">Me</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
          Have a project idea or want to connect?
          Feel free to reach out through email.
        </p>

        <a
          href="mailto:yuvansankarrajagandhi@gmail.com"
          className="mt-8 inline-block rounded-lg bg-cyan-400 px-8 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
        >
          Send Me an Email
        </a>

        <p className="mt-6 break-all text-sm text-slate-400">
          yuvansankarrajagandhi@gmail.com
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-7 text-center text-sm text-slate-500">
        <p>
          © 2026 Yuvansankarraja G. All Rights Reserved.
        </p>
        <p className="mt-2">
          Built with Next.js and Tailwind CSS
        </p>
      </footer>

    </main>
  );
}
