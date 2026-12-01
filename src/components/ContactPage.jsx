import { useState } from 'react';
import { ShieldCheck, BadgeCheck, MapPin } from 'lucide-react';
import Magnet from './Magnet';

const ContactSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const nextUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/contact` : '/contact';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage('');
    setIsSubmitting(true);

    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch('https://formsubmit.co/ajax/support@webdrave.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });

      const result = await res.json().catch(() => null);
      const isSuccess =
        res.ok && (result?.success === true || result?.success === 'true' || !result);

      if (isSuccess) {
        setIsSubmitted(true);
        form.reset();
      } else {
        setErrorMessage(
          result?.message ||
            'Unable to send your message right now. Please try again or email support@webdrave.com.'
        );
      }
    } catch {
      setErrorMessage(
        'Network error while sending your message. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      data-scroll
      data-scroll-section
      data-scroll-speed="0.1"
      className="w-full min-h-screen bg-[#171717] py-20 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-10 relative overflow-hidden"
    >
      {/* Header */}
      <div className="z-10 text-center mb-10">
        <div>
          <p className="text-sm font-spacebold uppercase tracking-wide text-heading">
            6. Get In Touch
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-spacebold mt-2 leading-snug uppercase">
            Contact With Us Now For your dream website.
          </h2>
        </div>
      </div>

      {/* Form */}
      <form
        action="https://formsubmit.co/support@webdrave.com"
        method="POST"
        onSubmit={handleSubmit}
        className="w-full flex flex-col md:flex-row items-center md:items-start justify-between gap-8"
      >
        <input type="hidden" name="_subject" value="New Contact Form Submission" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_next" value={nextUrl} />

        <div className="w-full md:w-[50%] mx-auto">
          <div className="mb-12 border-b border-[#8C8C8C] pb-2">
            <label
              htmlFor="name"
              className="block text-sm sm:text-base md:text-lg uppercase text-[#919191] tracking-wider mb-1"
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              disabled={isSubmitting}
              className="w-full bg-transparent text-white outline-none text-lg sm:text-xl disabled:opacity-60"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="border-b border-[#8C8C8C] pb-2">
              <label
                htmlFor="email"
                className="block text-sm sm:text-base md:text-lg uppercase text-[#919191] tracking-wider mb-1"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                disabled={isSubmitting}
                className="w-full bg-transparent text-white outline-none text-lg sm:text-xl disabled:opacity-60"
              />
            </div>
            <div className="border-b border-[#8C8C8C] pb-2">
              <label
                htmlFor="phone"
                className="block text-sm sm:text-base md:text-lg uppercase text-[#919191] tracking-wider mb-1"
              >
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                disabled={isSubmitting}
                className="w-full bg-transparent text-white outline-none text-lg sm:text-xl disabled:opacity-60"
              />
            </div>
          </div>

          <div className="border-b border-[#8C8C8C] pb-2 mb-8">
            <label
              htmlFor="message"
              className="block text-sm sm:text-base md:text-lg uppercase text-[#919191] tracking-wider mb-1"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              required
              disabled={isSubmitting}
              className="w-full bg-transparent text-white outline-none text-lg sm:text-xl resize-none disabled:opacity-60"
            />
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mb-6 rounded-md border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-200"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-4 w-fit px-10 py-4 bg-purple hover:shadow-[3px_3px_0_#ffffff] active:scale-[97%] active:shadow-[2px_2px_0_#ffffff] text-white text-md font-spacelight rounded-md transition-shadow duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Sending...' : 'Submit'}
          </button>
        </div>

        <Magnet padding={50} disabled={false} magnetStrength={15}>
          <div className="w-full md:w-auto flex justify-center">
            <img
              className="hover:scale-[105%] transition-all duration-200"
              src="/img/contact.png"
              alt="Contact illustration"
            />
          </div>
        </Magnet>
      </form>

      {/* Official Registered Business Details Bar */}
      <div className="mt-16 pt-8 border-t border-white/10">
        <div className="w-full rounded-2xl border border-white/15 bg-black/40 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-fit bg-white rounded-xl px-3.5 py-2.5 flex items-center justify-center flex-shrink-0">
              <img
                src="/img/soni-enterprises.png"
                alt="Soni Enterprises logo"
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-spacelight uppercase tracking-widest text-heading mb-1">
                Official Registered Entity
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-xl sm:text-2xl font-spacebold text-white uppercase">
                  Soni Enterprises
                </h3>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-purple/50 bg-purple/15 text-[11px] font-spacelight text-white">
                  <ShieldCheck size={12} className="text-purple" />
                  GST Verified
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-purple/50 bg-purple/15 text-[11px] font-spacelight text-white">
                  <BadgeCheck size={12} className="text-purple" />
                  MSME Registered
                </span>
              </div>
              <p className="text-xs font-spacelight text-white/60 mt-1">
                WebDrave operates under our official registered entity Soni Enterprises.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-8 text-sm font-spacelight">
            <div>
              <p className="text-xs uppercase tracking-wider text-heading mb-1 inline-flex items-center gap-1">
                <MapPin size={12} className="text-purple" />
                Registered Office
              </p>
              <p className="text-white/85 leading-relaxed">
                201, 1st Floor, Gali No - 4, Panchseel Colony, Faridabad, Haryana 121013, India
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 bg-white rounded-full p-1 flex items-center justify-center flex-shrink-0">
                <img
                  src="/img/gst-badge.png"
                  alt="GST logo"
                  className="h-full w-full object-contain rounded-full"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-heading mb-1">
                  GSTIN
                </p>
                <p className="text-white font-spacebold tracking-wider">
                  06GUCPD8376J1Z9
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 bg-white rounded-full p-1 flex items-center justify-center flex-shrink-0">
                <img
                  src="/img/msme-badge.png"
                  alt="MSME logo"
                  className="h-full w-full object-contain rounded-full"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-heading mb-1">
                  Udyam (MSME) Reg. No.
                </p>
                <p className="text-white font-spacebold tracking-wider">
                  UDYAM-HR-03-0015854
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isSubmitted && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-[#171717] border border-white/20 p-8 rounded-lg max-w-md text-center">
            <h3 className="text-2xl font-spacebold text-white mb-4">Thank you!</h3>
            <p className="text-[#CCCCCC] mb-6">
              Your message has been sent successfully.
            </p>
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-3 bg-purple text-white rounded-md hover:shadow-[3px_3px_0_#ffffff] transition-shadow duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;
