import Link from "next/link";

const updates = [
  {
    date: "Demo",
    text: "Online property tax payment window is available through the Citizen Portal.",
    href: "/services/payments",
  },
  {
    date: "Demo",
    text: "Mutation applications can be tracked using Application ID on the Mutation page.",
    href: "/services/mutation",
  },
  {
    date: "Demo",
    text: "Citizens may submit grievances related to water supply, sanitation and tax assessment.",
    href: "/citizen-services",
  },
  {
    date: "Demo",
    text: "Staff members may access the MIS dashboard using authorized credentials only.",
    href: "/login",
  },
];

export function NewsTicker() {
  const line = updates.map((u) => u.text).join("   •   ");

  return (
    <div className="bg-secondary text-white" role="region" aria-label="Latest updates">
      <div className="container mx-auto px-4 flex items-stretch">
        <div className="shrink-0 bg-primary px-3 py-2 text-xs font-bold uppercase tracking-wide flex items-center">
          Latest Updates
        </div>
        <div className="news-ticker flex-1 py-2 text-sm text-white/90">
          <div className="news-ticker-track">
            {line}
            {"   •   "}
            {line}
          </div>
        </div>
      </div>
      <div className="sr-only">
        {updates.map((u) => (
          <Link key={u.text} href={u.href}>
            {u.text}
          </Link>
        ))}
      </div>
    </div>
  );
}
