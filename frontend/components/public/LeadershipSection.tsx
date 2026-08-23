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
  featured?: boolean;
};

const galleryItems: GalleryItem[] = [
  {
    id: "pm",
    image: "/images/pm-modi.jpg",
    title: "Narendra Modi",
    subtitle: "Hon'ble Prime Minister of India",
    alt: "Narendra Modi, Hon'ble Prime Minister of India",
    objectPosition: "object-top",
    featured: true,
  },
  {
    id: "cm",
    image: "/images/cm-yogi.jpg",
    title: "Yogi Adityanath",
    subtitle: "Hon'ble Chief Minister of Uttar Pradesh",
    alt: "Yogi Adityanath, Hon'ble Chief Minister of Uttar Pradesh",
    objectPosition: "object-top",
    featured: true,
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
      className={cn(
        "gallery-card group relative overflow-hidden bg-[#eef0f3] cursor-pointer",
        item.featured && "sm:col-span-1"
      )}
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
      <div className={cn("relative w-full overflow-hidden", item.featured ? "aspect-[3/4]" : "aspect-[3/4]")}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={cn(
            "object-cover transition-transform duration-300 ease-out",
            item.objectPosition || "object-center",
            "group-hover:scale-[1.03] group-focus-visible:scale-[1.03]",
            active && "scale-[1.03]"
          )}
        />

        <figcaption
          className={cn(
            "gallery-caption pointer-events-none absolute inset-x-0 bottom-0 px-3 pb-3 pt-10",
            "bg-gradient-to-t from-black/80 via-black/45 to-transparent",
            "transition-all duration-300 ease-out",
            active
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
          )}
        >
          <p className="text-white text-sm font-semibold leading-snug">{item.title}</p>
          <p className="text-white/85 text-xs mt-0.5 leading-snug">{item.subtitle}</p>
        </figcaption>
      </div>
    </figure>
  );
}

export function LeadershipSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section className="border-y bg-white" aria-labelledby="gallery-heading">
      <div className="container mx-auto px-4 py-8 md:py-10">
        <div className="mb-5 md:mb-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Government at a Glance
          </p>
          <h2 id="gallery-heading" className="gov-section-title">
            Leadership &amp; Government Initiatives
          </h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Leadership portraits and selected public photographs related to digital governance,
            e-services and citizen-facing government initiatives. Hover or tap an image to view its caption.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-3">
          {galleryItems.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              active={activeId === item.id}
              onToggle={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
            />
          ))}
        </div>

        <p className="mt-3 text-[11px] text-muted-foreground leading-relaxed">
          Image credits: Publicly available official / Press Information Bureau photographs via
          Wikimedia Commons. Shown for institutional and informational reference only.
        </p>
      </div>
    </section>
  );
}
