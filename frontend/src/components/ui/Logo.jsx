import { Link } from "react-router-dom";

const Logo = ({ dark = false }) => (
  <Link to="/" className="flex items-center gap-2 select-none">
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand font-display text-lg font-bold text-white">
      D
    </span>
    <span className={`font-display text-xl font-bold ${dark ? "text-white" : "text-dark"}`}>
      Diragrad
    </span>
  </Link>
);

export default Logo;
