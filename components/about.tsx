import { Users, Target, Layers, TrendingUp } from "lucide-react"

const pillars = [
  {
    icon: Users,
    title: "Team Building",
    description:
      "Scaled design teams from 3 to 30+, establishing career ladders, mentorship programs, and cultures of craft.",
  },
  {
    icon: Target,
    title: "Design Strategy",
    description:
      "Translate business objectives into design roadmaps that align cross-functional teams around shared outcomes.",
  },
  {
    icon: Layers,
    title: "Design Systems",
    description:
      "Architected enterprise-grade design systems adopted by 20+ teams, driving consistency and velocity.",
  },
  {
    icon: TrendingUp,
    title: "Outcome-Driven",
    description:
      "Establish measurement frameworks that connect design decisions to business metrics and user satisfaction.",
  },
]

export function About() {
  return (
    <section id="about" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Top: heading left, body text right */}
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium tracking-widest uppercase text-primary">
              About
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground text-balance md:text-5xl">
              Leading through design, delivering through people
            </h2>
          </div>

          <div className="flex flex-col justify-center gap-6">
            <p className="text-base leading-relaxed text-muted-foreground">
              {"I am a Product Design Manager with 12+ years of experience building and leading high-performing design teams at scale. My approach blends strategic thinking with hands-on craft \u2014 I believe the best design leaders stay close to the work while empowering their teams to do their best."}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Throughout my career, I have led design for products serving
              millions of users across fintech, healthcare, enterprise SaaS, and
              consumer platforms. I specialize in building design organizations
              from the ground up, establishing design systems at scale, and
              creating research-informed product strategies that drive measurable
              business outcomes.
            </p>
          </div>
        </div>

        {/* Bottom: 4-column pillar cards */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                <pillar.icon size={20} className="text-primary" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
