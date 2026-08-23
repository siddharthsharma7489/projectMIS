import Image from "next/image";

const leaders = [
  {
    name: "Shri Narendra Modi",
    title: "Hon'ble Prime Minister of India",
    image: "/images/pm-modi.jpg",
    alt: "Official portrait of Hon'ble Prime Minister of India, Shri Narendra Modi",
  },
  {
    name: "Shri Yogi Adityanath",
    title: "Hon'ble Chief Minister of Uttar Pradesh",
    image: "/images/cm-yogi.jpg",
    alt: "Official portrait of Hon'ble Chief Minister of Uttar Pradesh, Shri Yogi Adityanath",
  },
];

export function LeadershipSection() {
  return (
    <section className="border-y bg-white" aria-labelledby="leadership-heading">
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="mb-6 md:mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Constitutional Leadership
          </p>
          <h2 id="leadership-heading" className="gov-section-title">
            Hon&apos;ble Leadership
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
            This portal operates under the administrative framework of the Government of India and
            the Government of Uttar Pradesh. Portraits below are shared for informational reference.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-3xl">
          {leaders.map((leader, i) => (
            <article
              key={leader.name}
              className={
                i === 0
                  ? "gov-card overflow-hidden reveal"
                  : "gov-card overflow-hidden reveal reveal-delay-1"
              }
            >
              <div className="aspect-[4/5] bg-[#f3f4f6] relative overflow-hidden">
                <Image
                  src={leader.image}
                  alt={leader.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
              <div className="bg-primary px-4 py-3 text-white">
                <h3 className="font-semibold text-sm sm:text-base leading-snug">{leader.name}</h3>
                <p className="text-white/90 text-xs sm:text-sm mt-0.5">{leader.title}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-4 text-[11px] text-muted-foreground">
          Image credits: Publicly available official photographs (Press Information Bureau /
          Wikimedia Commons). Displayed for institutional identification only.
        </p>
      </div>
    </section>
  );
}
