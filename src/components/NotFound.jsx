import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="min-h-[80vh] w-full bg-black text-white flex items-center justify-center px-6 pt-32 pb-16">
      <div className="max-w-xl w-full text-center">
        <p className="text-sm font-spacebold uppercase tracking-widest text-purple mb-3">
          404 — Page Not Found
        </p>
        <h1 className="text-5xl sm:text-7xl font-spacebold uppercase mb-6">
          Lost In <span className="text-purple">Space</span>
        </h1>
        <p className="text-base sm:text-lg font-spacelight text-white/75 mb-8">
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/"
            className="px-7 py-3 bg-purple text-white text-sm font-spacelight rounded-md hover:shadow-[3px_3px_0_#ffffff] transition-shadow duration-300"
          >
            Back To Home
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3 border border-white/30 text-white text-sm font-spacelight rounded-md hover:border-white transition-colors duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
