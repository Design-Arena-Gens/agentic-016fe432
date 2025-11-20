/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type HighlightStat = {
  label: string;
  value: string;
  description?: string;
};

type Milestone = {
  title: string;
  description: string;
};

type SuccessCard = {
  title: string;
  impact: string;
  detail: string;
};

type Slide = {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  points?: string[];
  stats?: HighlightStat[];
  quote?: { text: string; author: string; role?: string };
  milestones?: Milestone[];
  successStories?: SuccessCard[];
  highlight?: string;
  image?: { src: string; alt: string; credit?: string; source?: string };
  footerNote?: string;
};

const slides: Slide[] = [
  {
    id: "title",
    title: "Farmers: Stewards of the Land",
    subtitle: "Feeding the world, sustaining communities, anchoring economies",
    highlight:
      "Across the globe, over 1 billion farmers cultivate the food that nourishes 8+ billion people.",
    image: {
      src: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&w=1400&q=80",
      alt: "Farmer inspecting crops at sunrise",
      credit: "Jesse Gardner / Unsplash",
    },
  },
  {
    id: "role",
    title: "What Farmers Do",
    subtitle: "Multiple roles rolled into one demanding profession",
    points: [
      "Producers who manage soil, water, seeds, livestock, and machinery to deliver reliable harvests.",
      "Risk managers navigating weather shocks, pests, market volatility, and evolving regulations.",
      "Innovators blending ancestral knowledge with modern science to improve yields and resilience.",
      "Community anchors who generate employment, preserve cultural heritage, and steward landscapes.",
    ],
    footerNote:
      "Farmers adapt daily, making hundreds of on-the-spot decisions that influence food supply chains.",
  },
  {
    id: "economics",
    title: "Economic Contribution",
    subtitle: "Agriculture remains a cornerstone of national economies",
    stats: [
      {
        label: "4%",
        value: "Global GDP",
        description: "Generated directly by agriculture (World Bank, 2023)",
      },
      {
        label: "28%",
        value: "Employment",
        description: "Share of global workforce employed in farming-related roles",
      },
      {
        label: "70%",
        value: "Rural Income",
        description: "Portion of rural households relying on agriculture",
      },
    ],
    description:
      "Beyond direct output, farmers stimulate transport, processing, retail, textiles, biofuels, and the food-service economy.",
  },
  {
    id: "diversity",
    title: "Diversity in Agricultural Systems",
    subtitle: "Different farmers, different contexts",
    points: [
      "Smallholder farms (<2 hectares) produce roughly 35% of the world's food on just 12% of agricultural land.",
      "Commercial operations leverage precision tools, data analytics, and vertically integrated supply chains.",
      "Urban and peri-urban farmers shorten supply chains and bring fresh produce into megacities.",
      "Indigenous communities safeguard biodiversity hotspots through centuries-old agroecological practices.",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1439886183900-e79ec0057170?auto=format&fit=crop&w=1400&q=80",
      alt: "Terraced farms in mountainous landscape",
      credit: "Jason Zhao / Unsplash",
    },
  },
  {
    id: "challenges",
    title: "Challenges on the Ground",
    subtitle: "Persistent hurdles farmers confront every season",
    points: [
      "Climate volatility: drought, floods, and unpredictable seasons cut yields by up to 20% in some regions.",
      "Soil degradation: 33% of global soils are moderately to highly degraded, eroding long-term productivity.",
      "Access to finance: fewer than 30% of smallholder farmers have formal credit despite proven repayment rates.",
      "Market inequity: long value chains often deliver thin margins to producers while consumer prices rise.",
    ],
    highlight:
      "Resilient farming systems depend on risk-sharing, diversified income, and supportive infrastructure.",
  },
  {
    id: "innovation",
    title: "Technology Transforming Fields",
    subtitle: "From seed to storage, digital tools are redefining possibilities",
    points: [
      "Satellite imaging and IoT sensors provide real-time crop health diagnostics and water management insights.",
      "Drones and robotics automate seeding, pesticide application, and field scouting, reducing labor bottlenecks.",
      "Climate-smart seed varieties resist pests, heat, and drought, protecting harvests in harsh conditions.",
      "Fintech platforms unlock microloans and crop insurance within minutes via mobile phones.",
    ],
    footerNote:
      "Inclusive deployment remains key—tech must be affordable, interoperable, and accompanied by training.",
  },
  {
    id: "sustainability",
    title: "Building Climate-Smart Farms",
    subtitle: "Balancing productivity with regeneration",
    stats: [
      {
        label: "30-40%",
        value: "Yield gains",
        description: "Realized when adopting regenerative practices (cover crops, rotations, reduced tillage)",
      },
      {
        label: "50%",
        value: "Water savings",
        description: "Through drip irrigation and soil moisture monitoring in arid regions",
      },
      {
        label: "15%",
        value: "Emission cuts",
        description: "Achievable with improved livestock feed and manure management",
      },
    ],
    points: [
      "Agroforestry integrates trees with crops and livestock, diversifying income and sequestering carbon.",
      "Carbon farming rewards soil-health improvements through voluntary and compliance markets.",
      "Circular systems upcycle crop residues into bioenergy, compost, and nutrient-rich livestock feed.",
    ],
  },
  {
    id: "support",
    title: "Enabling Environment",
    subtitle: "Policies and partnerships that unlock farmer potential",
    milestones: [
      {
        title: "Inclusive finance",
        description:
          "Blended capital funds and cooperative lending reduce risk premiums for smallholders.",
      },
      {
        title: "Extension services",
        description:
          "Digital advisory hotlines and demonstration farms speed up knowledge transfer.",
      },
      {
        title: "Market linkages",
        description:
          "Guaranteed offtake agreements and transparent pricing boost income stability.",
      },
      {
        title: "Infrastructure & logistics",
        description:
          "Cold chains, rural roads, and storage facilities shrink post-harvest losses.",
      },
    ],
    footerNote:
      "Cross-sector coalitions—governments, agribusiness, fintech, NGOs—create ecosystems where farmers thrive.",
  },
  {
    id: "stories",
    title: "Success Stories",
    subtitle: "Evidence that investment pays off",
    successStories: [
      {
        title: "Kenyan dairy co-operatives",
        detail:
          "Digitized milk collection points track volume and quality, enabling instant payments via mobile banking.",
        impact: "+22% farmer income within 18 months",
      },
      {
        title: "Indian precision irrigation",
        detail:
          "Low-cost IoT soil probes paired with government subsidies helped smallholders upgrade to drip irrigation.",
        impact: "Saved 40% water while increasing yields",
      },
      {
        title: "Brazilian agroforestry clusters",
        detail:
          "Community-managed agroforestry restored degraded pastureland and opened premium cacao markets.",
        impact: "Replanted 6,500 hectares & created 1,200 green jobs",
      },
    ],
    quote: {
      text: "When farmers prosper, the entire food system becomes more resilient—from seed to supper.",
      author: "Agnes Kalibata",
      role: "President, Alliance for a Green Revolution in Africa",
    },
  },
  {
    id: "call-to-action",
    title: "Call to Action",
    subtitle: "Partner with farmers to shape a food-secure future",
    points: [
      "Invest in climate-resilient infrastructure, research, and data systems.",
      "Champion fair trade terms and inclusive procurement that reward sustainable practices.",
      "Support youth and women in agriculture through targeted training and capital.",
      "Elevate farmer voices in policymaking—co-design solutions with the people on the land.",
    ],
    highlight:
      "Strong farmer partnerships seed the innovation, equity, and sustainability our global food system demands.",
  },
];

const TOTAL_SLIDES = slides.length;

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(false);

  const progress = useMemo(
    () => ((currentSlide + 1) / TOTAL_SLIDES) * 100,
    [currentSlide]
  );

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide((prev) => {
      if (index < 0) return 0;
      if (index >= TOTAL_SLIDES) return TOTAL_SLIDES - 1;
      if (index === prev) return prev;
      return index;
    });
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, TOTAL_SLIDES - 1));
  }, []);

  const goPrevious = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious]);

  useEffect(() => {
    if (!autoAdvance) {
      return;
    }

    const id = window.setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev >= TOTAL_SLIDES - 1) {
          return prev;
        }
        return prev + 1;
      });
    }, 9000);

    return () => window.clearInterval(id);
  }, [autoAdvance]);

  useEffect(() => {
    if (currentSlide === TOTAL_SLIDES - 1) {
      setAutoAdvance(false);
    }
  }, [currentSlide]);

  const slide = slides[currentSlide];

  return (
    <div className="flex min-h-screen flex-col bg-transparent px-4 py-8 text-slate-800 md:px-8 lg:px-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blue-500">
              Interactive PPT
            </p>
            <h1 className="text-2xl font-semibold text-slate-900">
              Farmers: Resilience, Innovation, Impact
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setAutoAdvance((prev) => !prev)}
              className={`rounded-full border border-blue-500 px-5 py-2 text-sm font-medium transition-colors ${
                autoAdvance
                  ? "bg-blue-500 text-white"
                  : "bg-white text-blue-600 hover:bg-blue-50"
              }`}
            >
              {autoAdvance ? "Pause autoplay" : "Start autoplay"}
            </button>
            <button
              onClick={() => window.print()}
              className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-800"
            >
              Download / Print
            </button>
          </div>
        </header>

        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-emerald-500 to-orange-400 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
            aria-hidden
          />
        </div>

        <main className="gradient-border relative overflow-hidden rounded-3xl bg-white p-6 shadow-xl sm:p-10">
          <div className="relative z-10 grid gap-8 md:grid-cols-[2fr_1fr] md:gap-12">
            <section className="flex flex-col gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  Slide {currentSlide + 1} / {TOTAL_SLIDES}
                </p>
                <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                  {slide.title}
                </h2>
                {slide.subtitle ? (
                  <p className="mt-2 text-lg text-slate-600">
                    {slide.subtitle}
                  </p>
                ) : null}
              </div>

              {slide.highlight ? (
                <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-base text-blue-900 shadow-sm">
                  {slide.highlight}
                </div>
              ) : null}

              {slide.description ? (
                <p className="text-lg leading-relaxed text-slate-600">
                  {slide.description}
                </p>
              ) : null}

              {slide.points ? (
                <ul className="space-y-4 text-base leading-relaxed text-slate-700">
                  {slide.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-100"
                    >
                      <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {slide.stats ? (
                <div className="grid gap-4 sm:grid-cols-3">
                  {slide.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm"
                    >
                      <p className="text-sm font-medium uppercase tracking-wide text-blue-500">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-slate-900">
                        {stat.value}
                      </p>
                      {stat.description ? (
                        <p className="mt-2 text-sm text-slate-600">
                          {stat.description}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}

              {slide.milestones ? (
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-inner">
                  {slide.milestones.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="mt-1 h-3 w-3 flex-shrink-0 rounded-full bg-orange-400 shadow-sm" />
                      <div>
                        <p className="font-semibold text-slate-800">
                          {item.title}
                        </p>
                        <p className="text-sm text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {slide.successStories ? (
                <div className="grid gap-4 sm:grid-cols-3">
                  {slide.successStories.map((story) => (
                    <div
                      key={story.title}
                      className="flex h-full flex-col justify-between rounded-2xl border border-emerald-100 bg-emerald-50/80 p-5 text-sm text-emerald-900 shadow-sm"
                    >
                      <div>
                        <h3 className="text-base font-semibold text-emerald-800">
                          {story.title}
                        </h3>
                        <p className="mt-2 text-emerald-900/80">
                          {story.detail}
                        </p>
                      </div>
                      <p className="mt-4 font-semibold">{story.impact}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              {slide.quote ? (
                <figure className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6 shadow-sm">
                  <blockquote className="text-lg font-medium text-blue-900">
                    “{slide.quote.text}”
                  </blockquote>
                  <figcaption className="mt-3 text-sm font-medium text-blue-700">
                    — {slide.quote.author}
                    {slide.quote.role ? `, ${slide.quote.role}` : ""}
                  </figcaption>
                </figure>
              ) : null}

              {slide.footerNote ? (
                <p className="text-sm text-slate-500">{slide.footerNote}</p>
              ) : null}
            </section>

            <aside className="flex max-h-[32rem] flex-col gap-4 rounded-3xl border border-slate-100 bg-slate-50/80 p-4 shadow-inner md:p-6">
              {slide.image ? (
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={slide.image.src}
                    alt={slide.image.alt}
                    className="h-full w-full rounded-2xl object-cover object-center"
                  />
                  {slide.image.credit ? (
                    <p className="mt-2 text-xs text-slate-500">
                      {slide.image.credit}
                    </p>
                  ) : null}
                </div>
              ) : (
                <div className="flex h-full flex-col justify-center gap-2 rounded-2xl border border-dashed border-slate-200 bg-white/60 p-6 text-center text-sm text-slate-500">
                  <p>Use arrow keys or spacebar to navigate.</p>
                  <p>Tap the dots below to jump to a specific slide.</p>
                </div>
              )}
            </aside>
          </div>
        </main>

        <nav className="flex flex-col items-center gap-4 pb-4 pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={goPrevious}
              disabled={currentSlide === 0}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors enabled:hover:border-slate-400 enabled:hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              onClick={goNext}
              disabled={currentSlide === TOTAL_SLIDES - 1}
              className="rounded-full border border-blue-500 bg-blue-500 px-6 py-2 text-sm font-semibold text-white transition-colors enabled:hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {slides.map((item, index) => (
              <button
                key={item.id}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-3 w-3 rounded-full transition-all ${
                  currentSlide === index
                    ? "scale-125 bg-blue-500 shadow-lg"
                    : "bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
