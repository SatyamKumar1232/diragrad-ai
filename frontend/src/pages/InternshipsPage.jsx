import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineCurrencyRupee, HiBookmark, HiOutlineBookmark } from "react-icons/hi";
import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import SkeletonCard from "../components/ui/SkeletonCard";
import Pagination from "../components/ui/Pagination";
import SearchFilterBar from "../components/ui/SearchFilterBar";
import { internshipService, bookmarkService } from "../services/contentService";
import { useDebounce } from "../hooks/useDebounce";
import { useAuth } from "../context/AuthContext";
import { internshipsData } from "../data/homeData";

const InternshipsPage = () => {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [usedFallback, setUsedFallback] = useState(false);
  const [savedIds, setSavedIds] = useState(new Set());
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    setLoading(true);
    internshipService
      .getAll({ search: debouncedSearch, page, limit: 9 })
      .then(({ data }) => setData(data))
      .catch(() => setUsedFallback(true))
      .finally(() => setLoading(false));
  }, [debouncedSearch, page]);

  const handleBookmark = async (id) => {
    if (!isAuthenticated) return toast.error("Log in to save internships");
    try {
      await bookmarkService.add("internship", id);
      setSavedIds((prev) => new Set(prev).add(id));
      toast.success("Saved to bookmarks");
    } catch {
      toast.error("Could not save right now");
    }
  };

  const items = usedFallback ? internshipsData : data?.data;

  return (
    <MainLayout>
      <PageTransition>
        <section className="container-app py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Fresh opportunities</span>
            <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
              Find your internship
            </h1>
            <p className="mt-4 text-slate-500 dark:text-slate-300">
              Real openings from companies actively hiring students right now.
            </p>
          </Reveal>

          <div className="mt-10">
            <SearchFilterBar
              search={search}
              onSearchChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="Search internships..."
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)
              : items?.map((job, i) => {
                  const id = job._id || `${job.company}-${job.role}`;
                  const isSaved = savedIds.has(id);
                  const companyName = job.company?.name || job.company;
                  return (
                    <Reveal key={id} delay={(i % 3) * 0.06}>
                      <motion.div
                        whileHover={{ y: -6 }}
                        className="flex h-full flex-col rounded-card border border-slate-100 p-6 shadow-sm dark:border-slate-800"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 font-display font-bold text-primary">
                              {companyName?.[0]}
                            </span>
                            <div>
                              <h3 className="font-display font-semibold text-dark dark:text-white">{companyName}</h3>
                              <p className="text-sm text-slate-500 dark:text-slate-400">{job.title || job.role}</p>
                            </div>
                          </div>
                          {job._id && (
                            <button onClick={() => handleBookmark(job._id)} className="text-lg text-primary">
                              {isSaved ? <HiBookmark /> : <HiOutlineBookmark />}
                            </button>
                          )}
                        </div>

                        <div className="mt-5 space-y-2 text-sm text-slate-500 dark:text-slate-400">
                          <p className="flex items-center gap-2">
                            <HiOutlineCurrencyRupee className="text-primary" /> {job.salary || "Not disclosed"}
                          </p>
                          {job.location && (
                            <p className="flex items-center gap-2">
                              <HiOutlineLocationMarker className="text-primary" /> {job.location}
                            </p>
                          )}
                          <p className="flex items-center gap-2">
                            <HiOutlineCalendar className="text-primary" /> Apply by{" "}
                            {job.deadline ? new Date(job.deadline).toLocaleDateString() : job.deadline}
                          </p>
                        </div>

                        <a
                          href={job.applyLink || "#"}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-outline mt-6 w-full !py-2.5 text-sm"
                        >
                          Apply Now
                        </a>
                      </motion.div>
                    </Reveal>
                  );
                })}
          </div>

          {!loading && !usedFallback && (
            <Pagination page={data?.page || 1} pages={data?.pages || 1} onChange={setPage} />
          )}
        </section>
      </PageTransition>
    </MainLayout>
  );
};

export default InternshipsPage;
