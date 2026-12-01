import { useRef, useEffect, useState } from 'react';

const Testimonials = () => {
    const testimonials = [
{
    id: 1,
    name: "Ashish Rana",
    role: "Founder – Navi Mudra",
    text: "WebDrave completely transformed our CRM. The dashboard is intuitive, fast, and built exactly around how our finance team works. Smooth experience from start to finish.",
    bgColor: "bg-white",
    textColor: "text-black",
    starColor: "#5B68E4",
},
{
    id: 2,
    name: "Rahul Koli",
    role: "Founder – Anaya Escapes",
    text: "We wanted a luxury travel vibe that still felt easy to use — WebDrave absolutely nailed it. The design made our brand look global instantly.",
    bgColor: "bg-[#5B68E4]",
    textColor: "text-white",
    starColor: "#FFFFFF",
},
{
    id: 3,
    name: "Kartik",
    role: "Owner – Arvan Slides",
    text: "Our online store looks premium and loads lightning fast now. Customers love the new design. Big thanks to the WebDrave team for pulling this off!",
    bgColor: "bg-white",
    textColor: "text-black",
    starColor: "#5B68E4",
},
{
    id: 4,
    name: "Ashish Vasudev",
    role: "Founder – Raas Creation",
    text: "The website captures our ethnic aesthetic perfectly. Clean layout, smooth animations, and great SEO support — couldn’t have asked for better execution.",
    bgColor: "bg-[#5B68E4]",
    textColor: "text-white",
    starColor: "#FFFFFF",
},
{
    id: 5,
    name: "Shikhar",
    role: "Founder – Petals Foundation",
    text: "WebDrave built our NGO website from scratch with so much care. Their work helped us reach more people and showcase our initiatives beautifully.",
    bgColor: "bg-white",
    textColor: "text-black",
    starColor: "#5B68E4",
},
{
    id: 6,
    name: "Origo Atelier",
    role: "Experiential Design Studio",
    text: "WebDrave brought our spatial vision online with an interactive 3D experience that feels bold, fluid, and true to our design ethos. Every detail from motion to performance was dialed in.",
    bgColor: "bg-[#5B68E4]",
    textColor: "text-white",
    starColor: "#FFFFFF",
},
{
    id: 7,
    name: "SUP",
    role: "Social Up Marketing",
    text: "We wanted a website that shows off our creative edge without slowing down — WebDrave delivered a sharp, high-energy showcase that clients immediately connect with.",
    bgColor: "bg-white",
    textColor: "text-black",
    starColor: "#5B68E4",
},
{
    id: 8,
    name: "Urban Poet",
    role: "Artist – UPPERCUT",
    text: "Turning the UPPERCUT mixtape into an interactive 3D CD experience gave listeners something unforgettable. WebDrave understood the culture and made the release feel truly archival.",
    bgColor: "bg-[#5B68E4]",
    textColor: "text-white",
    starColor: "#FFFFFF",
},
{
    id: 9,
    name: "ParchPop",
    role: "D2C Food & Kitchen Brand",
    text: "From clean storytelling to smooth product presentation, WebDrave nailed our brand personality. The site feels fresh, vibrant, and built to convert from day one.",
    bgColor: "bg-white",
    textColor: "text-black",
    starColor: "#5B68E4",
},
{
    id: 10,
    name: "Vichaar Music",
    role: "Artist Collective – Vichaar Universe",
    text: "Our soundscape needed more than a standard artist page. WebDrave is crafting an immersive digital home for the VVVV series that matches our raw energy and sound.",
    bgColor: "bg-[#5B68E4]",
    textColor: "text-white",
    starColor: "#FFFFFF",
},
{
    id: 11,
    name: "Grand Tour",
    role: "Internship Management CRM",
    text: "WebDrave engineered a 3-level CRM that simplified how we manage student placements and partner workflows. Fast, structured, and tailored to real day-to-day operations.",
    bgColor: "bg-white",
    textColor: "text-black",
    starColor: "#5B68E4",
},
{
    id: 12,
    name: "Kommune.in",
    role: "Client Partner – Threads & Craft",
    text: "For Ananta Kriti’s exhibition site, WebDrave balanced heritage craft aesthetics with clear exhibitor and venue navigation. Smooth communication and thoughtful execution throughout.",
    bgColor: "bg-[#5B68E4]",
    textColor: "text-white",
    starColor: "#FFFFFF",
},
{
    id: 13,
    name: "Tranquility Lux",
    role: "Ecommerce & Wellness",
    text: "Our wellness store feels calm, elevated, and effortless to browse. WebDrave captured the luxury aesthetic we wanted while keeping the shopping flow seamless.",
    bgColor: "bg-white",
    textColor: "text-black",
    starColor: "#5B68E4",
},

    ];

    const repeated = [...testimonials, ...testimonials]; // Repeat testimonials for infinite scroll effect
    const scrollRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);

    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    // Auto scroll logic
    useEffect(() => {
        let animationFrameId;
        const scrollSpeed = 0.5;

        const scroll = () => {
            if (!isPaused && scrollRef.current) {
                scrollRef.current.scrollLeft += scrollSpeed;

                // Reset scroll for infinite effect
                if (
                    scrollRef.current.scrollLeft >=
                    scrollRef.current.scrollWidth / 2
                ) {
                    scrollRef.current.scrollLeft = 0;
                }
            }
            animationFrameId = requestAnimationFrame(scroll);
        };

        scroll();

        return () => cancelAnimationFrame(animationFrameId);
    }, [isPaused]);

    // Drag-to-pan logic
    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;

        const handleDown = (e) => {
            const pageX = e.pageX ?? e.touches?.[0]?.pageX;
            if (pageX == null) return;
            isDragging.current = true;
            startX.current = pageX;
            scrollLeft.current = container.scrollLeft;
            container.style.cursor = 'grabbing';
        };

        const handleMove = (e) => {
            if (!isDragging.current) return;
            const x = e.pageX ?? e.touches?.[0]?.pageX;
            if (x == null) return;
            const walk = (x - startX.current) * 1.5;
            container.scrollLeft = scrollLeft.current - walk;
        };

        const handleUp = () => {
            isDragging.current = false;
            container.style.cursor = 'grab';
        };

        container.addEventListener('mousedown', handleDown);
        container.addEventListener('mousemove', handleMove);
        container.addEventListener('mouseup', handleUp);
        container.addEventListener('mouseleave', handleUp);

        container.addEventListener('touchstart', handleDown);
        container.addEventListener('touchmove', handleMove);
        container.addEventListener('touchend', handleUp);

        return () => {
            container.removeEventListener('mousedown', handleDown);
            container.removeEventListener('mousemove', handleMove);
            container.removeEventListener('mouseup', handleUp);
            container.removeEventListener('mouseleave', handleUp);

            container.removeEventListener('touchstart', handleDown);
            container.removeEventListener('touchmove', handleMove);
            container.removeEventListener('touchend', handleUp);
        };
    }, []);

    return (
        <section className="relative w-full py-16 bg-black">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-right mb-10">
                <div>
             <p className="text-sm font-spacebold uppercase tracking-wide text-heading">5. What Our Clients Say</p>
             <h2 className="text-4xl font-spacelight mt-2 leading-snug">Hear it from those who’ve <span className='text-purple'>worked</span> with<br /> us — real <span className='text-purple'>feedback</span>, real results.
             </h2>
             </div>
             </div>

                {/* Slider */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-scroll scrollbar-hide cursor-grab"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    style={{ scrollBehavior: 'auto', msOverflowStyle: 'none', scrollbarWidth: 'none' }}
                >
                    {repeated.map((t, index) => (
                        <div key={index} className="w-[300px] h-[400px] flex-shrink-0">
                            <div className={`${t.bgColor} rounded-xl h-full p-6 flex flex-col relative`}>
                                <div className="flex gap-2 mb-8">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className="w-5 h-5"
                                            viewBox="0 0 23 22"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M11.5 0L14.081 7.9463H22.4616L15.6903 12.8574L18.2713 20.8037L11.5 15.8926L4.72871 20.8037L7.3097 12.8574L0.538408 7.9463H8.91899L11.5 0Z"
                                                fill={t.starColor}
                                            />
                                        </svg>
                                    ))}
                                </div>
                                <h3 className={`text-xl font-spacebold ${t.textColor} mb-4`}>{t.name}</h3>
                                <p className={`text-lg font-spaceregular ${t.textColor} mb-4`}>{t.role}</p>
                                <p className={`text-sm font-spacelight ${t.textColor}`}>{t.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
