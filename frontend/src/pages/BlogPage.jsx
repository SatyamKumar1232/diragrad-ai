import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import SkeletonCard from "../components/ui/SkeletonCard";
import Pagination from "../components/ui/Pagination";
import SearchFilterBar from "../components/ui/SearchFilterBar";
import { blogService } from "../services/contentService";
import { useDebounce } from "../hooks/useDebounce";

const BlogPage = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    setLoading(true);
    blogService
      .getAll({ search: debouncedSearch, page, limit: 9 })
      .then(({ data }) => setData(data))
      .catch(() => setData({ data: [] }))
      .finally(() => setLoading(false));
  }, [debouncedSearch, page]);

  return (
    <MainLayout>
      <PageTransition>
        <section className="container-app py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Insights</span>
            <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
              The Diragrad Blog
            </h1>
            <p className="mt-4 text-slate-500 dark:text-slate-300">
              Career tips, industry trends, and student success playbooks.
            </p>
          </Reveal>

          <div className="mt-10 mx-auto max-w-md">
            <SearchFilterBar search={search} onSearchChange={setSearch} placeholder="Search articles..." />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              : data?.data?.length
              ? data.data.map((post, i) => (
                  <Reveal key={post._id} delay={(i % 3) * 0.06}>
                    <motion.div whileHover={{ y: -6 }}>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="block h-full rounded-card border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="mb-4 h-40 w-full rounded-xl bg-gradient-brand opacity-90" />
                        <h3 className="font-display text-lg font-semibold text-dark dark:text-white">
                          {post.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                          {post.excerpt}
                        </p>
                      </Link>
                    </motion.div>
                  </Reveal>
                ))
              : (
                  <p className="col-span-full text-center text-slate-400">
                    No articles published yet — add some from the admin panel.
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

export default BlogPage;
