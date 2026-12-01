import { useEffect, useRef, useState, useCallback } from 'react';

const TextPressure = ({
  text = 'WEBDRAVE',
  fontFamily = 'Roboto Flex',
  fontUrl = '',

  width = true,
  weight = true,
  italic = true,
  alpha = false,

  flex = true,
  stroke = false,
  scale = false,

  textColor = '#FFFFFF',
  strokeColor = '#FF0000',
  strokeWidth = 2,
  className = '',

  minFontSize = 24,
}) => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const spansRef = useRef([]);

  const mouseRef = useRef({ x: 0, y: 0 });
  const cursorRef = useRef({ x: 0, y: 0 });

  const [fontSize, setFontSize] = useState(minFontSize);
  const [scaleY, setScaleY] = useState(1);
  const [lineHeight, setLineHeight] = useState(1);

  const chars = text.split('');

  const dist = (a, b) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorRef.current.x = e.clientX;
      cursorRef.current.y = e.clientY;
    };

    const handleTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const t = e.touches[0];
      cursorRef.current.x = t.clientX;
      cursorRef.current.y = t.clientY;
    };

    const handleTouchStart = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const t = e.touches[0];
      cursorRef.current.x = t.clientX;
      cursorRef.current.y = t.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    if (containerRef.current) {
      const { left, top, width: rectW, height: rectH } = containerRef.current.getBoundingClientRect();
      mouseRef.current.x = left + rectW / 2;
      mouseRef.current.y = top + rectH / 2;
      cursorRef.current.x = mouseRef.current.x;
      cursorRef.current.y = mouseRef.current.y;
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  const setSize = useCallback(() => {
    if (!containerRef.current || !titleRef.current) return;

    const styles = window.getComputedStyle(containerRef.current);
    const padX =
      (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
    const availableW = Math.max(0, containerRef.current.clientWidth - padX);
    const containerH = containerRef.current.clientHeight;

    const initialEstimate = Math.max(
      minFontSize,
      availableW / Math.max(1, chars.length * 0.72)
    );

    setFontSize(initialEstimate);
    setScaleY(1);
    setLineHeight(1);

    requestAnimationFrame(() => {
      if (!titleRef.current || !containerRef.current) return;

      const totalCharsWidth = spansRef.current.reduce(
        (acc, span) => acc + (span ? span.getBoundingClientRect().width : 0),
        0
      );

      let fittedFontSize = initialEstimate;
      if (totalCharsWidth > 0 && availableW > 0) {
        // Reserve ~14% horizontal room for flex spacing and hover width/weight expansion
        const targetFill = width ? 0.86 : 0.94;
        fittedFontSize = Math.max(
          minFontSize,
          initialEstimate * ((availableW * targetFill) / totalCharsWidth)
        );
      }

      setFontSize(fittedFontSize);

      requestAnimationFrame(() => {
        if (!titleRef.current) return;
        const textRect = titleRef.current.getBoundingClientRect();

        if (scale && textRect.height > 0 && containerH > 0) {
          const yRatio = containerH / textRect.height;
          setScaleY(yRatio);
          setLineHeight(yRatio);
        }
      });
    });
  }, [chars.length, minFontSize, scale, width]);

  useEffect(() => {
    setSize();
    window.addEventListener('resize', setSize);

    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setSize();
      });
    }

    return () => {
      active = false;
      window.removeEventListener('resize', setSize);
    };
  }, [setSize]);

  useEffect(() => {
    let rafId;
    const animate = () => {
      mouseRef.current.x += (cursorRef.current.x - mouseRef.current.x) / 15;
      mouseRef.current.y += (cursorRef.current.y - mouseRef.current.y) / 15;

      if (titleRef.current) {
        const titleRect = titleRef.current.getBoundingClientRect();
        const maxDist = Math.max(1, titleRect.width / 2);

        spansRef.current.forEach((span) => {
          if (!span) return;

          const rect = span.getBoundingClientRect();
          const charCenter = {
            x: rect.x + rect.width / 2,
            y: rect.y + rect.height / 2,
          };

          const d = dist(mouseRef.current, charCenter);

          const getAttr = (distance, minVal, maxVal) => {
            const ratio = Math.max(0, 1 - distance / maxDist);
            return minVal + (maxVal - minVal) * ratio;
          };

          const wdth = width ? Math.round(getAttr(d, 25, 118)) : 100;
          const wght = weight ? Math.round(getAttr(d, 100, 900)) : 400;
          const slntVal = italic ? getAttr(d, 0, -10).toFixed(2) : 0;
          const italVal = italic ? getAttr(d, 0, 1).toFixed(2) : 0;
          const alphaVal = alpha ? getAttr(d, 0.2, 1).toFixed(2) : 1;

          span.style.opacity = alphaVal;
          span.style.fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'slnt' ${slntVal}, 'ital' ${italVal}`;
        });
      }

      rafId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(rafId);
  }, [width, weight, italic, alpha, chars.length]);

  return (
    <div className="w-full overflow-hidden">
      <div
        ref={containerRef}
        className="relative w-full min-h-[110px] sm:min-h-[180px] md:min-h-[260px] px-6 md:px-10 overflow-hidden bg-transparent flex items-center"
      >
        <style>{`
          ${
            fontUrl
              ? `@font-face {
            font-family: '${fontFamily}';
            src: url('${fontUrl}');
            font-style: normal;
            font-display: swap;
          }`
              : ''
          }
          .stroke span {
            position: relative;
            color: ${textColor};
          }
          .stroke span::after {
            content: attr(data-char);
            position: absolute;
            left: 0;
            top: 0;
            color: transparent;
            z-index: -1;
            -webkit-text-stroke-width: ${strokeWidth}px;
            -webkit-text-stroke-color: ${strokeColor};
          }
        `}</style>

        <h1
          ref={titleRef}
          className={`w-full max-w-full overflow-hidden text-pressure-title ${className} ${flex ? 'flex justify-between items-center' : ''} ${stroke ? 'stroke' : ''} uppercase text-center select-none`}
          style={{
            fontFamily: `'${fontFamily}', sans-serif`,
            fontSize: `${fontSize}px`,
            lineHeight,
            transform: `scale(1, ${scaleY})`,
            transformOrigin: 'center top',
            margin: 0,
            fontWeight: 100,
            color: stroke ? undefined : textColor,
          }}
        >
          {chars.map((char, i) => (
            <span
              key={i}
              ref={(el) => (spansRef.current[i] = el)}
              data-char={char}
              className="inline-block"
            >
              {char}
            </span>
          ))}
        </h1>
      </div>

      {/* Footer Section */}
      <footer className="relative w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-10 mt-8 font-spacelight uppercase border-t border-gray-300 text-center py-6 gap-4 md:gap-0">
        {/* Left Section */}
        <div className="w-full md:w-auto">
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} WebDrave • Operated by Soni Enterprises. All rights reserved.
          </p>
        </div>

        {/* Center Section - Social Links */}
        <div className="w-full md:w-auto">
          <div className="flex items-center justify-center space-x-4">
            <a
              href="https://www.instagram.com/webdrave/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WebDrave Instagram"
              className="text-white/70 hover:text-white transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.415-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/webdrave/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WebDrave Facebook"
              className="text-white/70 hover:text-white transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/webdrave/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WebDrave LinkedIn"
              className="text-white/70 hover:text-white transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-auto">
          <p className="text-sm text-white/70">
            Made With <span className="text-red-500">❤️</span> by WebDrave
          </p>
        </div>
      </footer>
    </div>
  );
};

export default TextPressure;
