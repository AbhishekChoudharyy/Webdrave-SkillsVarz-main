import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Loader from "./components/Loader";
import NavBar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import Marque from "./components/Marque";
import ServicesSection from "./components/Service";
import Projects from "./components/Projects";
import AboutUs from "./components/About";
import WhyChooseWebdrave from "./components/WhyChooseWebdrave";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactPage";
import TextPressure from "./components/Footer";
import Cursor from "./components/CursorFollower";
import NotFound from "./components/NotFound";
import ErrorBoundary from "./components/ErrorBoundary";
import LocomotiveScroll from "locomotive-scroll";

const LOADER_STORAGE_KEY = "webdrave_loader_seen";

const hasSeenLoader = () => {
  try {
    return window.sessionStorage.getItem(LOADER_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

const markLoaderSeen = () => {
  try {
    window.sessionStorage.setItem(LOADER_STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
};

const ScrollManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    let locomotiveScroll;
    try {
      locomotiveScroll = new LocomotiveScroll();
    } catch (err) {
      console.error("Failed to initialize LocomotiveScroll:", err);
    }

    return () => {
      if (locomotiveScroll && typeof locomotiveScroll.destroy === "function") {
        locomotiveScroll.destroy();
      }
    };
  }, [pathname]);

  return null;
};

const Footer = () => (
  <TextPressure
    text="WEBDRAVE"
    flex={true}
    alpha={false}
    stroke={false}
    width={true}
    weight={true}
    italic={true}
    textColor="#ffffff"
    strokeColor="#ff0000"
    minFontSize={36}
  />
);

function App() {
  const [loading, setLoading] = useState(() => !hasSeenLoader());

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      markLoaderSeen();
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <Router>
      <div className="w-full min-h-screen text-white bg-black">
        {loading ? (
          <Loader />
        ) : (
          <ErrorBoundary>
            <ScrollManager />
            <Cursor />
            <NavBar />
            <Routes>
              {/* Full site structure on the home route */}
              <Route
                path="/"
                element={
                  <>
                    <LandingPage />
                    <Marque />
                    <ServicesSection />
                    <Projects />
                    <AboutUs />
                    <WhyChooseWebdrave />
                    <Testimonials />
                    <ContactSection />
                    <Footer />
                  </>
                }
              />
              {/* Individual routes for specific sections */}
              <Route
                path="/services"
                element={
                  <div className="pt-28">
                    <ServicesSection />
                    <Footer />
                  </div>
                }
              />
              <Route
                path="/works"
                element={
                  <div className="pt-24">
                    <Projects />
                    <Footer />
                  </div>
                }
              />
              <Route
                path="/contact"
                element={
                  <div className="pt-24">
                    <ContactSection />
                    <Footer />
                  </div>
                }
              />
              <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
              <Route
                path="*"
                element={
                  <>
                    <NotFound />
                    <Footer />
                  </>
                }
              />
            </Routes>
          </ErrorBoundary>
        )}
      </div>
    </Router>
  );
}

export default App;
