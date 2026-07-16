import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { HiOutlineClock, HiOutlineCheckCircle } from "react-icons/hi";
import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import { roadmapService } from "../services/contentService";
import { useAuth } from "../context/AuthContext";

const RoadmapDetail = () => {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    roadmapService
      .getBySlug(slug)
      .then(({ data }) => setRoadmap(data.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <MainLayout>
      <PageTransition>
        <section className="container-app py-20">
          {loading && <p className="text-center text-slate-400">Loading roadmap...</p>}

          {!loading && error && (
            <div className="text-center">
              <h1 className="font-display text-3xl font-bold text-dark dark:text-white">Roadmap not found</h1>
              <p className="mt-3 text-slate-500">
                This roadmap may not be seeded yet — run <code>npm run seed</code> in the backend.
              </p>
              <Link to="/roadmaps" className="btn-gradient mt-6 inline-flex">
                Back to Roadmaps
              </Link>
            </div>
          )}

          {!loading && roadmap && (
            <>
              <Reveal className="mx-auto max-w-2xl text-center">
                <span className="section-eyebrow">{roadmap.category}</span>
                <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
                  {roadmap.title}
                </h1>
                <p className="mt-4 text-slate-500 dark:text-slate-300">{roadmap.description}</p>
                <div className="mt-5 flex justify-center gap-2 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <HiOutlineClock /> {roadmap.duration}
                  </span>
                  <span>·</span>
                  <span>{roadmap.difficulty}</span>
                </div>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {roadmap.skills?.map((skill) => (
                    <span key={skill} className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
                      {skill}
                    </span>
                  ))}
                </div>
                <Link to={isAuthenticated ? "/dashboard" : "/register"} className="btn-gradient mt-8 inline-flex">
                  {isAuthenticated ? "Track This Roadmap" : "Sign Up to Start"}
                </Link>
              </Reveal>

              {roadmap.steps?.length > 0 && (
                <div className="mx-auto mt-16 max-w-2xl space-y-5">
                  {roadmap.steps
                    .sort((a, b) => a.order - b.order)
                    .map((step, i) => (
                      <Reveal key={i} delay={i * 0.05}>
                        <div className="flex gap-4 rounded-card border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                          <HiOutlineCheckCircle className="mt-1 shrink-0 text-2xl text-primary" />
                          <div>
                            <h3 className="font-display font-semibold text-dark dark:text-white">{step.title}</h3>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{step.description}</p>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                </div>
              )}
            </>
          )}
        </section>
      </PageTransition>
    </MainLayout>
  );
};

export default RoadmapDetail;
