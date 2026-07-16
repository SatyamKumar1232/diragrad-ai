import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center text-center">
    <h1 className="font-display text-7xl font-bold text-primary">404</h1>
    <p className="mt-3 text-slate-500">This page doesn't exist.</p>
    <Link to="/" className="btn-gradient mt-6">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
