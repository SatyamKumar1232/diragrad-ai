import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import { blogService } from "../services/contentService";

const BlogDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    blogService
      .getBySlug(slug)
      .then(({ data }) => setPost(data.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <MainLayout>
      <PageTransition>
        <article className="container-app max-w-3xl py-20">
          {loading && <p className="text-center text-slate-400">Loading article...</p>}

          {!loading && error && (
            <div className="text-center">
              <h1 className="font-display text-3xl font-bold text-dark dark:text-white">Article not found</h1>
              <Link to="/blog" className="btn-gradient mt-6 inline-flex">
                Back to Blog
              </Link>
            </div>
          )}

          {!loading && post && (
            <Reveal>
              <span className="section-eyebrow">{post.tags?.[0] || "Career"}</span>
              <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-4 text-sm text-slate-400">
                By {post.author?.name || "Diragrad Team"} ·{" "}
                {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}
              </p>

              <div className="mt-8 h-64 w-full rounded-card bg-gradient-brand" />

              <div className="prose prose-slate mt-10 max-w-none whitespace-pre-line dark:prose-invert">
                {post.content}
              </div>
            </Reveal>
          )}
        </article>
      </PageTransition>
    </MainLayout>
  );
};

export default BlogDetail;
