import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, BadgeCheck } from 'lucide-react';
import Video from './landingvideo';
import RoundedButton from './Button';
import Magnet from './Magnet';
import { gsap } from 'gsap';

const Landingpage = () => {
  const navigate = useNavigate();
  const [bgVideoFailed, setBgVideoFailed] = useState(false);

  useEffect(() => {
    // GSAP animations for elements
    gsap.fromTo(
      '.content',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 2, ease: 'power2.out', stagger: 0.4 }
    );

    gsap.fromTo(
      '.button',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 2, ease: 'power2.out', delay: 0.6, stagger: 0.4 }
    );
  }, []);

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden text-white flex items-center justify-center">
      {/* Background (abstract flowing design) */}
      <div className="absolute inset-0 z-0 opacity-80">
        {!bgVideoFailed && (
          <video
            autoPlay
            muted
            loop
            playsInline
            onError={() => setBgVideoFailed(true)}
            className="w-full h-full object-cover"
          >
            <source src="/videos/bg video.webm" type="video/webm" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 content">
        <p className="font-spacelight text-sm uppercase tracking-[0.2em] text-gray-400 mb-2">
          Creative Web Design Agency!!
        </p>
        <h1 className="font-spacebold text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-8 max-w-5xl">
          CREATIVE <span className="text-purple">MINDS</span>. POWERFUL <span className="text-purple">CODE</span>. WELCOME TO <span className="text-purple">WEBDRAVE</span>.
        </h1>
        <div className="font-spaceregular flex flex-wrap gap-4 justify-center">
          <Magnet padding={50} disabled={false} magnetStrength={10}>
            <RoundedButton
              label="Contact"
              icon={ArrowRight}
              className="button"
              onClick={() => navigate('/contact')}
            />
          </Magnet>

          <Magnet padding={50} disabled={false} magnetStrength={10}>
            <RoundedButton
              label="Explore us"
              icon={ArrowRight}
              className="button"
              onClick={() => navigate('/works')}
            />
          </Magnet>
        </div>

        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-spacelight text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm">
            <BadgeCheck size={14} className="text-purple" />
            MSME (Udyam) Registered
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm">
            <ShieldCheck size={14} className="text-purple" />
            GST Verified
          </span>
          <span className="text-white/60 text-[11px] uppercase tracking-wider px-2">
            Operated by Soni Enterprises
          </span>
        </button>
      </div>

      <div className="absolute bottom-40 left-60 max-sm:top-30 max-sm:left-41 ">
        <Video />
      </div>
    </section>
  );
};

export default Landingpage;
