import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiStar, HiOutlineUserGroup, HiOutlineClock } from "react-icons/hi";
import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import SkeletonCard from "../components/ui/SkeletonCard";
import Pagination from "../components/ui/Pagination";
import SearchFilterBar from "../components/ui/SearchFilterBar";
import { courseService } from "../services/contentService";
import { useDebounce } from "../hooks/useDebounce";

const levels = ["Beginner", "Intermediate", "Advanced"];

const CoursesPage = () => {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    setLoading(true);
    courseService
      .getAll({ search: debouncedSearch, level, page, limit: 9 })
      .then(({ data }) => setData(data))
      .catch(() => setData({ data: [] }))
      .finally(() => setLoading(false));
  }, [debouncedSearch, level, page]);

  return (
    <MainLayout>
      <PageTransition>
        <section className="container-app py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Learn by doing</span>
            <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
              Courses to close the gap
            </h1>
            <p className="mt-4 text-slate-500 dark:text-slate-300">
              Focused courses mapped directly to your roadmap's skill list.
            </p>
          </Reveal>

          <div className="mt-10">
            <SearchFilterBar
              search={search}
              onSearchChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="Search courses..."
              filters={[
                {
                  label: "All Levels",
                  value: level,
                  onChange: (v) => {
                    setLevel(v);
                    setPage(1);
                  },
                  options: levels,
                },
              ]}
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)
              : data?.data?.length
              ? data.data.map((course, i) => (
                  <Reveal key={course._id} delay={(i % 3) * 0.06}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      className="flex h-full flex-col rounded-card border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                      <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {course.level}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold text-dark dark:text-white">
                        {course.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                        {course.description}
                      </p>

                      <div className="mt-4 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <HiStar className="text-amber-400" /> {course.rating?.toFixed(1)}
                        </span>
                        <span className="flex items-center gap-1">
                          <HiOutlineUserGroup /> {course.enrolledCount?.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <HiOutlineClock /> {course.duration}
                        </span>
                      </div>

                      <Link
                        to={`/courses/${course.slug}`}
                        className="btn-gradient mt-6 w-full !py-2.5 text-sm"
                      >
                        {course.price ? `Enroll · ₹${course.price}` : "Enroll Free"}
                      </Link>
                    </motion.div>
                  </Reveal>
                ))
              : (
                  <p className="col-span-full text-center text-slate-400">
                    No courses found yet — run the backend seed script to populate sample courses.
                  </p>
                )}
          </div>

          {!loading && data?.pages > 1 && (
            <Pagination page={data.page} pages={data.pages} onChange={setPage} />
          )}
        </section>
      </PageTransition>
    </MainLayout>
  );
};

export default CoursesPage;
