import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import Roadmaps from "../components/home/Roadmaps";
import Internships from "../components/home/Internships";
import Testimonials from "../components/home/Testimonials";
import CTA from "../components/home/CTA";

const Home = () => (
  <MainLayout>
    <PageTransition>
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Roadmaps />
      <Internships />
      <Testimonials />
      <CTA />
    </PageTransition>
  </MainLayout>
);

export default Home;
