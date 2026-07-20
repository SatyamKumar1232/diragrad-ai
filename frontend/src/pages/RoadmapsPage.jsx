import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineClock } from "react-icons/hi";
import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import SkeletonCard from "../components/ui/SkeletonCard";
import Pagination from "../components/ui/Pagination";
import SearchFilterBar from "../components/ui/SearchFilterBar";
import { roadmapService } from "../services/contentService";
import { useDebounce } from "../hooks/useDebounce";
import { roadmapsData } from "../data/homeData";
import { degreeRoadmaps } from "../data/degreeRoadmaps";

const categories = ["BA", "B.Sc", "B.Com", "BCA", "B.Tech", "BBA", "B.Ed", "LLB", "MBA", "ITI", "Diploma"];

const difficultyColor = {
  Beginner: "bg-emerald-100 text-emerald-700",
  Intermediate: "bg-amber-100 text-amber-700",
  Advanced: "bg-rose-100 text-rose-700",
};

const RoadmapsPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [usedFallback, setUsedFallback] = useState(false);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    setLoading(true);
    roadmapService
      .getAll({ search: debouncedSearch, category, page, limit: 8 })
      .then(({ data }) => setData(data))
      .catch(() => setUsedFallback(true))
      .finally(() => setLoading(false));
  }, [debouncedSearch, category, page]);

  let items = usedFallback ? roadmapsData : data?.data;

    if (category && category !== "All Students" && degreeRoadmaps[category]) {
    items = degreeRoadmaps[category];
  }

  return (
    <MainLayout>
      <PageTransition>
        <section className="container-app py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Career paths</span>
            <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
              Explore career roadmaps
            </h1>
            <p className="mt-4 text-slate-500 dark:text-slate-300">
              A structured, skill-by-skill plan for every major tech career path.
            </p>
          </Reveal>

          <div className="mt-10">
            <SearchFilterBar
              search={search}
              onSearchChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="Search roadmaps..."
              filters={[
                {
                  label: "All Categories",
                  value: category,
                  onChange: (v) => {
                    setCategory(v);
                    setPage(1);
                  },
                  options: categories,
                },
              ]}
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : items?.map((r, i) => (
                  <Reveal key={r.title + i} delay={(i % 4) * 0.06}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      className="flex h-full flex-col rounded-card border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                      <span
                        className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                          difficultyColor[r.difficulty] || difficultyColor.Beginner
                        }`}
                      >
                        {r.difficulty}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold text-dark dark:text-white">
                        {r.title}
                      </h3>
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <HiOutlineClock /> {r.duration}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {r.skills?.slice(0, 3).map((skill) => (
                          <span key={skill} className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                            {skill}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/roadmaps/${r.slug || r.category}`}
                        className="btn-gradient mt-6 w-full !py-2.5 text-sm"
                      >
                        View Roadmap
                      </Link>
                    </motion.div>
                  </Reveal>
                ))}
          </div>

          {!loading && !usedFallback && (
            <Pagination page={data?.page || 1} pages={data?.pages || 1} onChange={setPage} />
          )}
        </section>
      </PageTransition>
    </MainLayout>
  );
};

export default RoadmapsPage;
