// src/components/CursorFollower.jsx
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const HOVER_SELECTOR = "button, a, .magnet, .cursor-hover, img";

const Cursor = () => {
  const cursorRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    };

    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);

    return () => {
      window.removeEventListener("resize", checkIsMobile);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    if (isMobile) {
      cursor.style.display = "none";
      return;
    }

    cursor.style.display = "block";

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX + 10,
        y: e.clientY + 10,
        duration: 0.2,
        ease: "power2.out",
      });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest(HOVER_SELECTOR)) {
        gsap.to(cursor, {
          scale: 2,
          duration: 0.2,
        });
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest(HOVER_SELECTOR)) {
        gsap.to(cursor, {
          scale: 1,
          duration: 0.2,
        });
      }
    };

    document.addEventListener("mousemove", moveCursor, { passive: true });
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [isMobile]);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
    ></div>
  );
};

export default Cursor;
