import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";

const ComingSoon = ({ title, description }) => (
  <MainLayout>
    <PageTransition>
      <section className="container-app flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <span className="section-eyebrow">{title}</span>
        <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white">{title}</h1>
        <p className="mt-4 max-w-md text-slate-500 dark:text-slate-400">
          {description || "This page is on our build roadmap and is coming soon."}
        </p>
      </section>
    </PageTransition>
  </MainLayout>
);

export default ComingSoon;
