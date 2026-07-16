import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import Reveal from "../ui/Reveal";

const CTA = () => (
  <section className="py-24">
    <div className="container-app">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-brand px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Ready to transform your career?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Join thousands of students already building their future with Diragrad's AI Career OS.
          </p>
          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-primary shadow-lg transition-transform hover:scale-105"
          >
            Get Started Free <HiArrowRight />
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);

export default CTA;
