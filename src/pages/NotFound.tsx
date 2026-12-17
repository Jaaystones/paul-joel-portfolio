import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6 text-ink">
      <div className="glass max-w-sm rounded-3xl p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">Error 404</p>
        <h1 className="mt-2 font-display text-5xl font-semibold tracking-[-0.035em]">Page not found.</h1>
        <a href="/" className="btn-ink mt-6">
          Back to home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
