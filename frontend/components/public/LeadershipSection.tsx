"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type GalleryItem = {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  alt: string;
  objectPosition?: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: "pm",
    image: "/images/pm-modi.jpg",
    title: "Narendra Modi",
    subtitle: "Hon'ble Prime Minister of India",
    alt: "Narendra Modi, Hon'ble Prime Minister of India",
    objectPosition: "object-top",
  },
  {
    id: "cm",
    image: "/images/cm-yogi.jpg",
    title: "Yogi Adityanath",
    subtitle: "Hon'ble Chief Minister of Uttar Pradesh",
    alt: "Yogi Adityanath, Hon'ble Chief Minister of Uttar Pradesh",
    objectPosition: "object-top",
  },
  {
    id: "up-swearing",
    image: "/images/gallery/up-swearing.jpg",
    title: "Uttar Pradesh Administration",
    subtitle: "Government formation ceremony, Lucknow",
    alt: "Uttar Pradesh government swearing-in ceremony in Lucknow",
    objectPosition: "object-center",
  },
  {
    id: "up-investors",
    image: "/images/gallery/up-investors.jpg",
    title: "UP Investors Summit",
    subtitle: "Investment and development initiatives in Uttar Pradesh",
    alt: "UP Investors Summit 2018 in Lucknow, Uttar Pradesh",
    objectPosition: "object-center",
  },
  {
    id: "up-expressway",
    image: "/images/gallery/up-expressway.jpg",
    title: "Infrastructure Development",
    subtitle: "Expressway development in Uttar Pradesh",
    alt: "Eastern Peripheral Expressway dedication event in Uttar Pradesh",
    objectPosition: "object-center",
  },
  {
    id: "up-highway",
    image: "/images/gallery/up-highway.jpg",
    title: "Road Connectivity",
    subtitle: "National highway projects in Uttar Pradesh",
    alt: "National highway foundation event in Saharanpur, Uttar Pradesh",
    objectPosition: "object-center",
  },
  {
    id: "up-lucknow",
    image: "/images/gallery/up-lucknow.jpg",
    title: "State Leadership Visit",
    subtitle: "Official engagement in Lucknow, Uttar Pradesh",
    alt: "Official welcome at Lucknow, Uttar Pradesh",
    objectPosition: "object-center",
  },
  {
    id: "up-science",
    image: "/images/gallery/up-science.jpg",
    title: "Science & Innovation",
    subtitle: "India International Science Festival, Lucknow",
    alt: "India International Science Festival curtain raiser in Lucknow, Uttar Pradesh",
    objectPosition: "object-center",
  },
  {
    id: "digital-india",
    image: "/images/gallery/digital-india.jpg",
    title: "Digital Governance",
    subtitle: "Technology-enabled government services",
    alt: "Digital India Week launch — digital governance initiative",
    objectPosition: "object-center",
  },
  {
    id: "egov",
    image: "/images/gallery/egov-workshop.jpg",
    title: "e-Governance",
    subtitle: "Digital transformation of public services",
    alt: "e-Governance workshop for Common Service Centres",
    objectPosition: "object-center",
  },
  {
    id: "csc",
    image: "/images/gallery/gov-services.jpg",
    title: "Government Services",
    subtitle: "Technology-enabled public service delivery",
    alt: "Common Service Centre supporting citizen digital services",
    objectPosition: "object-center",
  },
  {
    id: "payments",
    image: "/images/gallery/digi-payments.jpg",
    title: "Digital Payments",
    subtitle: "Citizen-facing digital payment initiatives",
    alt: "Digi-Dhan digital payments initiative event",
    objectPosition: "object-center",
  },
  {
    id: "inclusion",
    image: "/images/gallery/digital-inclusion.jpg",
    title: "Digital Inclusion",
    subtitle: "Expanding access to digital public services",
    alt: "Digital inclusion initiative supporting remote-area digital access",
    objectPosition: "object-center",
  },
];

function GalleryCard({
  item,
  active,
  onToggle,
}: {
  item: GalleryItem;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <figure
      className="gallery-card group relative overflow-hidden bg-[#eef0f3] cursor-pointer"
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label={`${item.title}. ${item.subtitle}`}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
    >
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 33vw, (max-width: 1024px) 20vw, 16vw"
          className={cn(
            "object-cover transition-transform duration-300 ease-out",
            item.objectPosition || "object-center",
            "group-hover:scale-[1.03] group-focus-visible:scale-[1.03]",
            active && "scale-[1.03]"
          )}
        />

        <figcaption
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 px-2 pb-2 pt-8",
            "bg-gradient-to-t from-black/80 via-black/45 to-transparent",
            "transition-all duration-300 ease-out",
            active
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
          )}
        >
          <p className="text-white text-[11px] sm:text-xs font-semibold leading-snug">{item.title}</p>
          <p className="text-white/85 text-[10px] sm:text-[11px] mt-0.5 leading-snug line-clamp-2">
            {item.subtitle}
          </p>
        </figcaption>
      </div>
    </figure>
  );
}

export function LeadershipSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section className="border-y bg-white" aria-labelledby="gallery-heading">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="mb-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Government at a Glance
          </p>
          <h2 id="gallery-heading" className="text-xl md:text-2xl font-bold text-secondary tracking-tight">
            Leadership &amp; Uttar Pradesh Initiatives
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
            Leadership portraits and selected public photographs from Uttar Pradesh governance,
            infrastructure and digital initiatives. Hover or tap an image to view its caption.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-1.5 sm:gap-2">
          {galleryItems.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              active={activeId === item.id}
              onToggle={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
            />
          ))}
        </div>

        <p className="mt-2.5 text-[11px] text-muted-foreground leading-relaxed">
          Image credits: Publicly available official / Press Information Bureau photographs via
          Wikimedia Commons. Shown for institutional and informational reference only.
        </p>
      </div>
    </section>
  );
}
