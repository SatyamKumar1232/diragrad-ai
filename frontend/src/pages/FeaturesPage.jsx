import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import CTA from "../components/home/CTA";
import Reveal from "../components/ui/Reveal";

const FeaturesPage = () => (
  <MainLayout>
    <PageTransition>
      <section className="container-app pt-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Product</span>
          <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
            Built for every stage of your career journey
          </h1>
        </Reveal>
      </section>
      <Features />
      <HowItWorks />
      <CTA />
    </PageTransition>
  </MainLayout>
);

export default FeaturesPage;
