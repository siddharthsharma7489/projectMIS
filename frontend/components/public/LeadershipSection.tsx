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

const leaders: GalleryItem[] = [
  {
    id: "pm",
    image: "/images/pm-modi.jpg",
    title: "Narendra Modi",
    subtitle: "Hon'ble Prime Minister of India",
    alt: "Narendra Modi, Hon'ble Prime Minister of India",
    objectPosition: "object-[center_18%]",
  },
  {
    id: "cm",
    image: "/images/cm-yogi.jpg",
    title: "Yogi Adityanath",
    subtitle: "Hon'ble Chief Minister of Uttar Pradesh",
    alt: "Yogi Adityanath, Hon'ble Chief Minister of Uttar Pradesh",
    objectPosition: "object-[center_16%]",
  },
];

const galleryItems: GalleryItem[] = [
  {
    id: "up-swearing",
    image: "/images/gallery/up-swearing.jpg",
    title: "UP Administration",
    subtitle: "Government ceremony, Lucknow",
    alt: "Uttar Pradesh government swearing-in ceremony in Lucknow",
  },
  {
    id: "up-investors",
    image: "/images/gallery/up-investors.jpg",
    title: "UP Investors Summit",
    subtitle: "Development initiatives, Lucknow",
    alt: "UP Investors Summit 2018 in Lucknow, Uttar Pradesh",
  },
  {
    id: "up-expressway",
    image: "/images/gallery/up-expressway.jpg",
    title: "Infrastructure",
    subtitle: "Expressway development in UP",
    alt: "Eastern Peripheral Expressway dedication event in Uttar Pradesh",
  },
  {
    id: "up-highway",
    image: "/images/gallery/up-highway.jpg",
    title: "Road Connectivity",
    subtitle: "Highway projects in UP",
    alt: "National highway foundation event in Saharanpur, Uttar Pradesh",
  },
  {
    id: "up-lucknow",
    image: "/images/gallery/up-lucknow.jpg",
    title: "Lucknow Engagement",
    subtitle: "Official visit, Uttar Pradesh",
    alt: "Official welcome at Lucknow, Uttar Pradesh",
  },
  {
    id: "up-science",
    image: "/images/gallery/up-science.jpg",
    title: "Science Festival",
    subtitle: "IISF curtain raiser, Lucknow",
    alt: "India International Science Festival curtain raiser in Lucknow",
  },
  {
    id: "digital-india",
    image: "/images/gallery/digital-india.jpg",
    title: "Digital Governance",
    subtitle: "Technology-enabled services",
    alt: "Digital India Week launch — digital governance initiative",
  },
  {
    id: "egov",
    image: "/images/gallery/egov-workshop.jpg",
    title: "e-Governance",
    subtitle: "Public service digitalisation",
    alt: "e-Governance workshop for Common Service Centres",
  },
  {
    id: "csc",
    image: "/images/gallery/gov-services.jpg",
    title: "Citizen Services",
    subtitle: "Common Service Centre",
    alt: "Common Service Centre supporting citizen digital services",
  },
  {
    id: "payments",
    image: "/images/gallery/digi-payments.jpg",
    title: "Digital Payments",
    subtitle: "Digi-Dhan initiatives",
    alt: "Digi-Dhan digital payments initiative event",
  },
  {
    id: "inclusion",
    image: "/images/gallery/digital-inclusion.jpg",
    title: "Digital Inclusion",
    subtitle: "Access to digital services",
    alt: "Digital inclusion initiative supporting remote-area digital access",
  },
];

function LeaderCard({ item }: { item: GalleryItem }) {
  return (
    <figure className="group relative aspect-[4/5] max-h-[220px] w-full overflow-hidden rounded-[3px] bg-[#e5e7eb]">
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes="(max-width: 640px) 45vw, 200px"
        priority
        className={cn(
          "object-cover transition-transform duration-300 ease-out",
          item.objectPosition || "object-center",
          "group-hover:scale-[1.03]"
        )}
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-2.5 pb-2.5 pt-10">
        <p className="text-white text-xs sm:text-sm font-semibold leading-tight">{item.title}</p>
        <p className="text-white/90 text-[10px] sm:text-xs leading-tight mt-0.5">{item.subtitle}</p>
      </figcaption>
    </figure>
  );
}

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
      className="group relative h-[72px] sm:h-[84px] md:h-[96px] overflow-hidden bg-[#e5e7eb] cursor-pointer rounded-[2px]"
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
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes="(max-width: 640px) 25vw, (max-width: 1024px) 16vw, 12vw"
        className={cn(
          "object-cover transition-transform duration-300 ease-out",
          item.objectPosition || "object-center",
          "group-hover:scale-[1.04] group-focus-visible:scale-[1.04]",
          active && "scale-[1.04]"
        )}
      />

      <figcaption
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 px-1.5 pb-1.5 pt-6",
          "bg-gradient-to-t from-black/85 via-black/50 to-transparent",
          "transition-all duration-300 ease-out",
          active
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
        )}
      >
        <p className="text-white text-[10px] font-semibold leading-tight truncate">{item.title}</p>
        <p className="text-white/85 text-[9px] leading-tight truncate">{item.subtitle}</p>
      </figcaption>
    </figure>
  );
}

export function LeadershipSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section className="border-y bg-white" aria-labelledby="gallery-heading">
      <div className="container mx-auto px-4 py-5 md:py-6">
        <div className="mb-3 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary mb-0.5">
            Government at a Glance
          </p>
          <h2 id="gallery-heading" className="text-lg md:text-xl font-bold text-secondary tracking-tight">
            Leadership &amp; Uttar Pradesh Initiatives
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Leadership portraits and a compact gallery of Uttar Pradesh governance initiatives. Hover or tap gallery tiles for captions.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-md mb-4">
          {leaders.map((item) => (
            <LeaderCard key={item.id} item={item} />
          ))}
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-1 sm:gap-1.5">
          {galleryItems.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              active={activeId === item.id}
              onToggle={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
            />
          ))}
        </div>

        <p className="mt-2 text-[10px] text-muted-foreground leading-relaxed">
          Image credits: Official / PIB photographs via Wikimedia Commons — informational reference only.
        </p>
      </div>
    </section>
  );
}
