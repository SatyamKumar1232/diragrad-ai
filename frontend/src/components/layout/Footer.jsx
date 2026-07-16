import { Link } from "react-router-dom";
import { FaTwitter, FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import Logo from "../ui/Logo";

const footerLinks = {
  Company: [
    { label: "About", to: "/about" },
    { label: "Careers", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],
  Resources: [
    { label: "Roadmaps", to: "/roadmaps" },
    { label: "Internships", to: "/internships" },
    { label: "Courses", to: "/courses" },
    { label: "Blog", to: "/blog" },
  ],
  Legal: [
    { label: "Privacy Policy", to: "/privacy" },
    { label: "Terms of Service", to: "/terms" },
  ],
};

const Footer = () => {
  return (
    <footer className="border-t border-slate-100 bg-white dark:border-slate-800 dark:bg-dark">
      <div className="container-app grid grid-cols-2 gap-10 py-16 md:grid-cols-5">
        <div className="col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-slate-500 dark:text-slate-400">
            Your AI-powered career operating system — plan smarter, achieve bigger.
          </p>
          <div className="mt-6 flex gap-3">
            {[FaTwitter, FaLinkedin, FaInstagram, FaGithub].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-primary hover:text-white dark:bg-slate-800"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="mb-4 font-display text-sm font-semibold text-dark dark:text-white">{heading}</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-500 transition-colors hover:text-primary dark:text-slate-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold text-dark dark:text-white">Newsletter</h4>
          <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">Career tips, monthly.</p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full rounded-l-full border border-slate-200 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary dark:border-slate-700"
            />
            <button className="rounded-r-full bg-gradient-brand px-4 text-sm font-semibold text-white">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-slate-100 py-6 text-center text-xs text-slate-400 dark:border-slate-800">
        © {new Date().getFullYear()} Diragrad. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
