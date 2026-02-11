import Link from "next/link"
import Image from "next/image"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative px-6 pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* Left column — copy */}
        <div>
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-primary">
            Product Design Manager
          </p>
          <h1 className="max-w-lg text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl font-serif text-balance">
            Crafting products through design leadership
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            I lead design teams to build products that matter. With over a
            decade of experience scaling design organizations, I specialize in
            translating strategic vision into exceptional user experiences.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              View Case Studies
              <ArrowDown size={14} />
            </Link>
            <Link
              href="/#about"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              About Me
            </Link>
          </div>
        </div>

        {/* Right column — photo with decorative element */}
        <div className="relative flex justify-end">
          {/* Decorative rounded rectangle */}
          <div className="absolute -bottom-4 left-4 z-10 h-28 w-24 rounded-2xl bg-secondary md:left-8" />

          {/* Headshot */}
          <div className="relative z-20 w-full max-w-md overflow-hidden rounded-3xl">
            <Image
              src="/images/headshot.jpg"
              alt="Portrait of Morgan Hale, Product Design Manager"
              width={480}
              height={600}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
