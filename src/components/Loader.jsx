import { useEffect, useRef } from "react";
import gsap from "gsap";

const Loader = () => {
  const loaderRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        loaderRef.current,
        { opacity: 0, scale: 3 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }
      ).to(loaderRef.current, {
        opacity: 0,
        duration: 0.6,
        delay: 1,
        ease: "power2.inOut",
      });
    }, loaderRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="fixed inset-0 bg-black flex flex-col items-center justify-center animate-pulse z-[100]"
      ref={loaderRef}
    >
      <img src="/img/logo.svg" alt="WebDrave logo" />
    </div>
  );
};

export default Loader;
