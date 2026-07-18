import { useEffect, useRef, useState } from "react";
import backgroundImage from "../assets/Mainbg.png";
import menImage from "../assets/MIB.png";
import RembrantImage from "../assets/Rembrant.png";
import JustinImage from "../assets/Justin.png";
import EarthImage from "../assets/Earth.png";

const useInView = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.25 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return { ref, inView };
};

const MissionSection = () => {
    const { ref, inView } = useInView();

    const points = [
        "Protect Humanity",
        "Monitor Alien Activity",
        "Maintain Intergalactic Peace",
    ];

    return (
        <section
            ref={ref}
            className="relative w-full overflow-hidden bg-[#05060f] text-white py-24 px-6"
        >
            <div className="absolute inset-0 bg-linear-to-b from-[#05060f] via-[#0b0f2a]/80 to-[#05060f]" />
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[70%] rounded-full bg-linear-to-r from-orange-500/10 via-fuchsia-600/10 to-transparent blur-3xl" />

            <div className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-14 md:gap-20">
                {/* Text */}
                <div
                    className={`flex-1 text-center md:text-left transition-all duration-700 ease-out ${
                        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                >
                    <span className="uppercase tracking-[0.4em] text-xs md:text-sm text-white/50">
                        Est. 1997
                    </span>
                    <h3 className="mt-3 text-3xl md:text-5xl font-black tracking-tight">
                        Mission Briefing
                    </h3>
                    <div className="mt-5 h-px w-16 bg-white/30 mx-auto md:mx-0" />

                    <p className="mt-6 text-sm md:text-base leading-relaxed text-white/60 max-w-md mx-auto md:mx-0">
                        Since 1997, the Men in Black have protected Earth from
                        extraterrestrial threats while preserving the secrecy
                        of alien existence. Our mission is simple.
                    </p>

                    <ul className="mt-8 space-y-4 inline-block text-left">
                        {points.map((point, i) => (
                            <li
                                key={point}
                                className={`flex items-center gap-4 transition-all duration-700 ease-out ${
                                    inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                                }`}
                                style={{ transitionDelay: inView ? `${200 + i * 120}ms` : "0ms" }}
                            >
                                <span className="h-2 w-2 shrink-0 bg-orange-400/80 rotate-45" />
                                <span className="text-sm md:text-base tracking-wide text-white/80">
                                    {point}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Earth */}
                <div
                    className={`flex-1 flex justify-center transition-all duration-700 ease-out delay-150 ${
                        inView ? "opacity-100 scale-100" : "opacity-0 scale-90"
                    }`}
                >
                    <div className="relative h-74 w-74 md:h-80 md:w-80">
                        {/* orbit ring */}
                        <div className="absolute inset-4.5 rounded-full border border-white/10" />
                        <div className="absolute inset-8 rounded-full border border-white/5" />

                        {/* ambient glow */}
                        <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-3xl" />

                        <img
                            src={EarthImage}
                            alt="Earth"
                            className="relative h-full w-full rounded-full object-cover shadow-[0_0_60px_rgba(80,140,255,0.35)] animate-[float_6s_ease-in-out_infinite]"
                        />
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-14px); }
                }
            `}</style>
        </section>
    );
};

type AgentSectionProps = {
    name: string;
    role: string;
    image: string;
    bio: string;
    reverse?: boolean;
};

const AgentSection = ({ name, role, image, bio, reverse }: AgentSectionProps) => {
    const { ref, inView } = useInView();

    return (
        <section
            ref={ref}
            className="relative w-full overflow-hidden bg-[#05060f] text-white py-24 px-6"
        >
            {/* same gradient language as the hero */}
            <div className="absolute inset-0 bg-linear-to-b from-[#05060f] via-[#0b0f2a]/80 to-[#05060f]" />
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[70%] rounded-full bg-linear-to-r from-orange-500/10 via-fuchsia-600/10 to-transparent blur-3xl" />

            <div
                className={`relative z-10 max-w-5xl mx-auto flex flex-col ${
                    reverse ? "md:flex-row-reverse" : "md:flex-row"
                } items-center gap-12 md:gap-16`}
            >
                {/* Portrait — sharp edges, no rounding, HUD-style corner brackets */}
                <div
                    className={`shrink-0 transition-all duration-700 ease-out ${
                        inView ? "opacity-100 translate-x-0" : `opacity-0 ${reverse ? "translate-x-10" : "-translate-x-10"}`
                    }`}
                >
                    <div className="group relative h-74 w-74 md:h-80 md:w-80">
                        {/* corner brackets */}
                        <span className="absolute -top-2 -left-2 h-6 w-6 border-t-2 border-l-2 border-white/40" />
                        <span className="absolute -top-2 -right-2 h-6 w-6 border-t-2 border-r-2 border-white/40" />
                        <span className="absolute -bottom-2 -left-2 h-6 w-6 border-b-2 border-l-2 border-white/40" />
                        <span className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-white/40" />

                        <div className="h-full w-full overflow-hidden border border-white/15 grayscale group-hover:grayscale-0 transition-all duration-500">
                            <div
                                className="h-full w-full bg-cover bg-center scale-100 group-hover:scale-110 transition-transform duration-700 ease-out"
                                style={{ backgroundImage: `url(${image})` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Text */}
                <div
                    className={`text-center md:text-left transition-all duration-700 ease-out delay-150 ${
                        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                >
                    <span className="uppercase tracking-[0.4em] text-xs md:text-sm text-white/50">
                        Classified Personnel File
                    </span>
                    <h3 className="mt-3 text-3xl md:text-5xl font-black tracking-tight">
                        {name}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.3em] text-white/40">
                        {role}
                    </p>
                    <div className="mt-5 h-px w-16 bg-white/30 mx-auto md:mx-0" />
                    <p className="mt-6 text-sm md:text-base leading-relaxed text-white/60 max-w-md mx-auto md:mx-0">
                        {bio}
                    </p>
                </div>
            </div>
        </section>
    );
};

const Home = () => {
    return (
        <div>
            {/* ================= HERO ================= */}
            <section className="relative min-h-screen w-full overflow-hidden bg-[#05060f] text-white flex items-center justify-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${backgroundImage})` }}
                />

                <div className="absolute inset-0 bg-linear-to-b from-[#05060f]/90 via-[#0b0f2a]/60 to-[#05060f]/95" />

                <div className="relative z-10 flex flex-col items-center text-center px-6 ">
                    <span className="uppercase tracking-[0.4em] text-xs md:text-sm text-white/60 mt-8">
                        Protecting the world, quietly
                    </span>

                    <h1 className="font-black leading-none text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.25)] text-[6rem] md:text-[8rem]">
                        MIB
                    </h1>

                    <h2 className=" text-2xl md:text-4xl font-bold tracking-[0.3em] text-white/90">
                        MEN IN BLACK
                    </h2>

                    <div className="relative mt-2 w-75 md:w-125 lg:w-162.5">
                        <img
                            src={menImage}
                            alt="Men in Black"
                            className="w-full object-contain drop-shadow-2xl"
                            style={{
                                maskImage:
                                    "linear-gradient(to bottom, black 60%, transparent 100%)",
                                WebkitMaskImage:
                                    "linear-gradient(to bottom, black 60%, transparent 100%)",
                            }}
                        />

                        {/* Left agent hover zone */}
                        <div className="group absolute inset-y-0 left-0 w-1/2">
                            <div className="absolute inset-0 bg-linear-to-r to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                                <span className="h-px w-20 bg-white/40 mb-2" />
                                <span className="text-[13px] uppercase tracking-[0.35em] text-white/50">
                                    Agent
                                </span>
                                <span className="text-sm md:text-base font-semibold tracking-[0.15em] whitespace-nowrap">
                                    Rembrant
                                </span>
                            </div>
                        </div>

                        {/* Right agent hover zone */}
                        <div className="group absolute inset-y-0 right-0 w-1/2">
                            <div className="absolute inset-0 bg-linear-to-l to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                                <span className="h-px w-20 bg-white/40 mb-2" />
                                <span className="text-[13px] uppercase tracking-[0.35em] text-white/50">
                                    Agent
                                </span>
                                <span className="text-sm md:text-base font-semibold tracking-[0.15em] whitespace-nowrap">
                                    Justin
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <MissionSection />


            <AgentSection
                name="Rembrant"
                role="Senior Field Agent"
                image={RembrantImage}
                bio="A veteran field agent known for calm precision under pressure. Rembrant has spent years keeping the unknown out of the public eye."
            />

            <AgentSection
                name="Justin"
                role="Field Agent"
                image={JustinImage}
                bio="The newest recruit, sharp instincts and quick on his feet. Justin brings fresh eyes to cases no one else wants to touch."
                reverse
            />

            <footer className="relative w-full overflow-hidden bg-[#05060f] text-white pt-16 pb-8 px-6">
                <div className="absolute inset-0 bg-linear-to-b from-[#05060f] via-[#0b0f2a]/70 to-black" />
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-linear-to-t from-orange-500/10 via-fuchsia-600/5 to-transparent" />

                <div className="relative z-10 max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
                        <div className="text-center md:text-left">
                            <h4 className="text-3xl font-black tracking-widest">MIB</h4>
                            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/40">
                                Men In Black Division
                            </p>
                        </div>

                        <div className="flex gap-10 text-sm">
                            <div className="text-center md:text-left">
                                <p className="uppercase tracking-[0.25em] text-[11px] text-white/40 mb-3">
                                    Division
                                </p>
                                <ul className="space-y-2 text-white/60">
                                    <li className="hover:text-white transition-colors cursor-pointer">About</li>
                                    <li className="hover:text-white transition-colors cursor-pointer">Agents</li>
                                    <li className="hover:text-white transition-colors cursor-pointer">Cases</li>
                                </ul>
                            </div>
                            <div className="text-center md:text-left">
                                <p className="uppercase tracking-[0.25em] text-[11px] text-white/40 mb-3">
                                    Contact
                                </p>
                                <ul className="space-y-2 text-white/60">
                                    <li className="hover:text-white transition-colors cursor-pointer">Report a Sighting</li>
                                    <li className="hover:text-white transition-colors cursor-pointer">Headquarters</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-14 h-px w-full bg-white/10" />

                    <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
                        <p className="tracking-widest uppercase">
                            © {new Date().getFullYear()} MIB — Men In Black. All rights reserved.
                        </p>
                        <p className="tracking-widest uppercase">
                            Neuralyzed since 1997
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;