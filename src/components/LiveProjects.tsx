import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Project } from "../types";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ferola from "../assets/ferola.jpeg";
import massage from "../assets/massage.jpeg";
import flora from "../assets/flora.jpeg";
import otakuverse from "../assets/otakuverse.jpeg";
import fionka from "../assets/fionka.jpeg";
import livabed from "../assets/livabed.jpeg";
import massagejedah from "../assets/massagejedah.jpeg";
import mazagelmelok from "../assets/mazagelmelok.jpg";
import kintur from "../assets/kintur.jpeg"

import DemoProjects from "./DemoProjects";

const projects: Project[] = [
  {
    image: mazagelmelok,
    title:
      "Mazag El Melouk - Premium Nuts & Snacks E-commerce Store (Shopify)",
    description:
      "Rebuilt and developed a conversion-focused e-commerce store for Mazag El Melouk, a premium nuts, snacks, sweets, coffee, and dried fruits brand. The project combined e-commerce strategy, UX/UI, CRO, Shopify development, product architecture, and mobile optimization to transform the store into a more structured and intuitive shopping experience. The website was strategically organized around product discovery, best sellers, categories, promotional offers, trust elements, and brand storytelling, with a strong focus on reducing friction and guiding customers from discovery to purchase.",
    demo: "https://mazagalmelouk.com/",
  },
  {
    image: kintur,
    title:
      "KINTUR — Men’s Homewear (Shopify)",
    description:
      "Designed and developed a Shopify landing page for KINTUR, a men's homewear brand targeting the Iraqi market. The project focused on creating a clear, mobile-first shopping experience that highlights the product offer, presents the six available colors, simplifies size selection, and guides customers through a streamlined purchase journey.",
    demo: "https://massagejedah.com/",
  },
  {
    image: massagejedah,
    title:
      "Massage Riyadh — Hotel Massage Landing Page (Shopify)",
    description:
      "A luxury, conversion-focused landing page for a premium men’s home & hotel massage service in Riyadh, built with a black & gold visual identity, clear UX hierarchy, and a streamlined WhatsApp booking journey.",
    demo: "https://massagejedah.com/",
  },
  {
    image: livabed,
    title: "Livabed — Luxury Sleep Experience (Shopify)",
    description:
      "A refined Shopify experience crafted for premium comfort and effortless shopping. From the visual identity to product presentation and conversion-focused UX, every detail was designed to give Livabed a luxury, hotel-inspired presence while making the journey from discovery to purchase smoother and more intuitive. Shopify Development · UX/UI · CRO · SEO · E-commerce Strategy",
    demo: "https://livabed.com/",
  },
  {
    image: fionka,
    title: "Fionka Store — Luxury Footwear - Shopify",
    description:
      "A complete Shopify experience designed for a modern women’s footwear brand, combining luxury aesthetics, clean UX, and conversion-focused e-commerce strategy. The store was restructured around premium visual storytelling, curated collections, product discovery, and a seamless shopping journey across Desktop & Mobile. A key feature is the dynamic product-specific Size Guide, where measurements adapt to each footwear model instead of relying on a traditional static size chart. Shopify Development · UX/UI · CRO · Custom Liquid · Responsive Design",
    demo: "https://fionkastore.com/",
  },
  {
    image: ferola,
    title: "Ferola Swim - Luxury Swimwear Store (Shopify)",
    description:
      "Designed and developed a premium Shopify store for Ferola Swim, an Egyptian luxury swimwear brand specializing in burkinis, bikinis, tankinis, and men's swimwear. The project focused on creating a modern shopping experience through custom theme customization, conversion-focused UI/UX, premium visual branding, SEO optimization, responsive design, and a seamless customer journey. I also integrated engaging content including video carousels, customer reviews, product hotspots, and custom Liquid sections to strengthen trust and enhance the overall shopping experience.",
    demo: "https://www.ferolaswim.shop/",
  },
  {
    image: flora,
    title: "Flora Gallery - Handmade Jewelry Store (easy order)",
    description:
      "Designed and developed a modern e-commerce store for Flora Gallery, a handmade jewelry brand. The project focused on creating a premium shopping experience through custom UI design, responsive layouts, HTML/CSS customization, brand identity implementation, and user-centered design. Every detail was crafted to reflect the brand's elegant and natural aesthetic while ensuring a smooth and intuitive user experience",
    demo: "https://floragallery.store/",
  },
  {
    image: massage,
    title: "Massage Manzely - landing page (Shopify)",
    description:
      "Designed and developed a high-converting Shopify landing page for a licensed home & hotel massage service in Saudi Arabia. Built with a strong focus on CRO, UX, SEO, bilingual support, and WhatsApp lead generation. Every section was strategically crafted to build trust, address customer pain points, and guide visitors toward booking a session.",
    demo: "https://massagemanzely.com/",
  },
  {
    image: otakuverse,
    title: "Otakuverse – Fashion Store (easy order)",
    description:
      "Designed and developed a complete e-commerce experience for Otakuverse, an anime fashion brand. The project included UI/UX design, responsive web layouts, HTML/CSS customization, brand identity integration, product page optimization, and user journey enhancements. The final result delivers a visually engaging shopping experience that captures the spirit of anime culture while maintaining usability, performance, and accessibility.",
    demo: "https://otakuverse.myeasyorders.com/",
  },
];

const LiveProjects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">
            Portfolio
          </h2>
          <h1 className="text-4xl md:text-6xl font-bold">
            Live <span className="text-white/60">Projects</span>
          </h1>
        </div>

        <div className="relative lg:px-16">
          <button
            type="button"
            aria-label="Previous project"
            className="live-projects-prev hidden lg:flex items-center justify-center absolute left-0 top-[calc(50%-2rem)] -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 cursor-pointer [&.swiper-button-disabled]:opacity-25 [&.swiper-button-disabled]:pointer-events-none"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next project"
            className="live-projects-next hidden lg:flex items-center justify-center absolute right-0 top-[calc(50%-2rem)] -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 cursor-pointer [&.swiper-button-disabled]:opacity-25 [&.swiper-button-disabled]:pointer-events-none"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <Swiper
            spaceBetween={30}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: ".live-projects-prev",
              nextEl: ".live-projects-next",
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            modules={[Pagination, Navigation, Autoplay]}
            className="project-swiper !pb-16"
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1280: { slidesPerView: 3 },
            }}
          >
          {projects.map((project, index) => (
            <SwiperSlide key={index}>
              <div className="glass rounded-[2rem] overflow-hidden flex flex-col w-full h-[540px] group border border-white/5 hover:border-primary/20 transition-all duration-500 shadow-2xl">
                <div className="h-60 w-full shrink-0 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                </div>

                <div className="p-8 flex flex-col flex-grow space-y-4">
                  <h3 className="text-2xl font-bold tracking-tight line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed line-clamp-4">
                    {project.description}
                  </p>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group/link"
                  >
                    View Store
                    <svg
                      className="w-5 h-5 group-hover/link:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
          </Swiper>
        </div>
      </div>

      <style>{`
        .project-swiper .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: white;
          opacity: 0.1;
          transition: all 0.3s ease;
        }
        .project-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: var(--color-primary);
          width: 32px;
          border-radius: 6px;
        }
      `}</style>
      <DemoProjects />
    </section>
  );
};

export default LiveProjects;
