import Link from "next/link";

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--gray-200)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)] text-sm font-bold text-white">
            EL
          </div>
          <span className="text-lg font-semibold text-[var(--gray-900)]">
            Esh Labs
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#services"
            className="text-sm font-medium text-[var(--gray-600)] transition-colors hover:text-[var(--gray-900)]"
          >
            Services
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-[var(--gray-600)] transition-colors hover:text-[var(--gray-900)]"
          >
            About
          </a>
          <a
            href="#process"
            className="text-sm font-medium text-[var(--gray-600)] transition-colors hover:text-[var(--gray-900)]"
          >
            Process
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--primary-dark)]"
          >
            Contact Us
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[var(--gray-50)] to-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.08),_transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">
            Software Development &middot; AI Solutions &middot; Mobile Apps
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-[var(--gray-900)] sm:text-5xl lg:text-6xl">
            Building Digital Products
            <br />
            <span className="text-[var(--primary)]">From Concept to Launch</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--gray-600)]">
            Esh Labs LLC is a software company that designs, develops, and ships
            consumer technology products. We specialize in mobile applications
            and AI-driven tools that solve real problems for real users.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--primary)] px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-[var(--primary-dark)]"
            >
              Start a Project
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--gray-300)] bg-white px-6 py-3 text-base font-medium text-[var(--gray-700)] shadow-sm transition-colors hover:bg-[var(--gray-50)]"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Mobile App Development",
    description:
      "We build native and cross-platform mobile applications for iOS and Android. From consumer apps to enterprise tools, we handle the entire lifecycle — architecture, development, testing, and App Store deployment.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    title: "AI-Powered Software",
    description:
      "We integrate artificial intelligence and machine learning into software products. Whether it's natural language processing, computer vision, or predictive analytics, we build AI features that deliver measurable value.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
  },
  {
    title: "Web Applications",
    description:
      "We design and develop modern web applications using the latest frameworks and technologies. Our web solutions are fast, accessible, and built to scale — from MVPs to production-grade platforms.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A8.966 8.966 0 0 1 3 12c0-1.264.26-2.466.732-3.558" />
      </svg>
    ),
  },
  {
    title: "Product Strategy & Prototyping",
    description:
      "Not sure where to start? We help founders and teams validate ideas through rapid prototyping and strategic product planning. We turn rough concepts into clear roadmaps with working prototypes.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">
            What We Do
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--gray-900)] sm:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--gray-600)]">
            We offer end-to-end software development services, from initial
            concept and design to development, deployment, and ongoing support.
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-[var(--gray-200)] bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-[var(--gray-900)]">
                {service.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[var(--gray-600)]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-[var(--gray-50)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">
              About Esh Labs
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--gray-900)] sm:text-4xl">
              A Software Company Built for Builders
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[var(--gray-600)]">
              Esh Labs LLC is a Wyoming-based software company focused on
              creating digital products that people actually use. We combine
              technical expertise with product thinking to build mobile apps,
              AI-driven tools, and web platforms.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--gray-600)]">
              Our approach is hands-on and iterative. We believe in shipping
              early, learning from users, and improving fast. Whether we&apos;re
              building our own products or partnering with clients, we focus on
              delivering software that works — software that&apos;s reliable,
              well-crafted, and built to grow.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--gray-600)]">
              We explore new software ideas from concept to launch, and we bring
              the same rigor to every project — clean architecture, thoughtful
              UX, and pragmatic engineering decisions.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <p className="text-3xl font-bold text-[var(--primary)]">Mobile</p>
              <p className="mt-1 text-sm text-[var(--gray-600)]">
                iOS &amp; Android app development
              </p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <p className="text-3xl font-bold text-[var(--primary)]">AI</p>
              <p className="mt-1 text-sm text-[var(--gray-600)]">
                Intelligent features &amp; automation
              </p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <p className="text-3xl font-bold text-[var(--primary)]">Web</p>
              <p className="mt-1 text-sm text-[var(--gray-600)]">
                Modern web apps &amp; platforms
              </p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <p className="text-3xl font-bold text-[var(--primary)]">Product</p>
              <p className="mt-1 text-sm text-[var(--gray-600)]">
                Strategy, design &amp; prototyping
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We start by understanding your goals, users, and constraints. We research the problem space and define what success looks like before writing any code.",
  },
  {
    step: "02",
    title: "Design & Prototype",
    description:
      "We create wireframes and interactive prototypes to validate ideas quickly. This lets us iterate on the user experience before investing in full development.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "We build your product using modern, proven technologies. Our development process includes continuous integration, code reviews, and automated testing.",
  },
  {
    step: "04",
    title: "Launch & Iterate",
    description:
      "We deploy your product to production and monitor its performance. Post-launch, we analyze user feedback and usage data to drive the next round of improvements.",
  },
];

function Process() {
  return (
    <section id="process" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">
            How We Work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--gray-900)] sm:text-4xl">
            Our Process
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--gray-600)]">
            Every project follows a structured but flexible process designed to
            reduce risk and deliver results efficiently.
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div key={item.step} className="relative">
              <p className="text-5xl font-bold text-[var(--primary)]/15">
                {item.step}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-[var(--gray-900)]">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-[var(--gray-600)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const technologies = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "Node.js",
  "Python",
  "Swift",
  "Kotlin",
  "PostgreSQL",
  "AWS",
  "Vercel",
  "OpenAI",
];

function Technologies() {
  return (
    <section className="bg-[var(--gray-50)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">
            Tech Stack
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--gray-900)] sm:text-4xl">
            Technologies We Use
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--gray-600)]">
            We pick the right tool for the job. Here are some of the
            technologies we work with regularly.
          </p>
        </div>
        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--gray-200)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--gray-700)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">
              Get In Touch
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--gray-900)] sm:text-4xl">
              Let&apos;s Build Something Together
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--gray-600)]">
              Have an idea for a product? Need help with development? Reach out
              to us — we&apos;d love to hear about your project and discuss how
              we can help bring it to life.
            </p>
            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-[var(--gray-900)]">Email</p>
                  <a
                    href="mailto:nicolas@eshlabsllc.com"
                    className="mt-1 text-[var(--gray-600)] transition-colors hover:text-[var(--primary)]"
                  >
                    nicolas@eshlabsllc.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-[var(--gray-900)]">Phone</p>
                  <a
                    href="tel:+13072165759"
                    className="mt-1 text-[var(--gray-600)] transition-colors hover:text-[var(--primary)]"
                  >
                    (307) 216-5759
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-[var(--gray-900)]">Office</p>
                  <p className="mt-1 text-[var(--gray-600)]">
                    30 N Gould St, Ste N
                    <br />
                    Sheridan, WY 82801
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-[var(--gray-200)] bg-[var(--gray-50)] p-8">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">
              Send Us a Message
            </h3>
            <p className="mt-1 text-sm text-[var(--gray-600)]">
              Fill out the form and we&apos;ll get back to you within 24 hours.
            </p>
            <form
              action={`mailto:nicolas@eshlabsllc.com`}
              method="post"
              encType="text/plain"
              className="mt-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-[var(--gray-700)]"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="mt-1 w-full rounded-lg border border-[var(--gray-300)] px-4 py-2.5 text-sm text-[var(--gray-900)] placeholder-[var(--gray-400)] outline-none transition-colors focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[var(--gray-700)]"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="mt-1 w-full rounded-lg border border-[var(--gray-300)] px-4 py-2.5 text-sm text-[var(--gray-900)] placeholder-[var(--gray-400)] outline-none transition-colors focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[var(--gray-700)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1 w-full resize-none rounded-lg border border-[var(--gray-300)] px-4 py-2.5 text-sm text-[var(--gray-900)] placeholder-[var(--gray-400)] outline-none transition-colors focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--primary-dark)]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--gray-200)] bg-[var(--gray-50)]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-xs font-bold text-white">
              EL
            </div>
            <span className="font-semibold text-[var(--gray-900)]">
              Esh Labs LLC
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 text-sm text-[var(--gray-500)] sm:items-end">
            <p>&copy; {year} Esh Labs LLC. All rights reserved.</p>
            <p>30 N Gould St, Ste N, Sheridan, WY 82801</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
