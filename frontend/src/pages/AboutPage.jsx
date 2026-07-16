import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import Stats from "../components/home/Stats";
import CTA from "../components/home/CTA";

const values = [
  { title: "Student-first", description: "Every feature starts from a real student's career problem." },
  { title: "Data-driven guidance", description: "Recommendations grounded in real skill and hiring data." },
  { title: "Radical accessibility", description: "Core career tools stay free — always." },
];

const AboutPage = () => (
  <MainLayout>
    <PageTransition>
      <section className="container-app py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Our mission</span>
          <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
            Building the AI Career OS for the next generation
          </h1>
          <p className="mt-4 text-slate-500 dark:text-slate-300">
            Diragrad exists to close the gap between where students are and where the job market needs
            them to be — with a clear, personalized plan instead of guesswork.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="rounded-card border border-slate-100 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display font-semibold text-dark dark:text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Stats />
      <CTA />
    </PageTransition>
  </MainLayout>
);

export default AboutPage;
