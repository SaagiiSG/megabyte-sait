import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { LogoMark } from "@/components/logo-mark";
import { CountUp, Reveal, Scene, TagQuote } from "@/components/motion-bits";
import { ShaderBackground } from "@/components/shader-background";

// Every fact on this page comes from this SAIT story. Nothing else is known about the club yet.
const STORY_URL =
  "https://www.sait.ca/link/stories/2026/06/storymegabyte-keeps-momentum-building-for-technology-students-at-sait";
// shortcut: no public Discord invite found, so the button says "coming soon"; paste the club's invite here when they share it.
const DISCORD_URL: string | null = null;

const NAV = [
  { href: "#story", label: "Story" },
  { href: "#hackathon", label: "Hackathon" },
  { href: "#team", label: "Team" },
  { href: "#join", label: "Join" },
];

const TEAM = [
  { name: "Nida Aamir", role: "President", was: "Graphic Designer during the rebuild", program: "Bachelor of Technology, Software Development ’26" },
  { name: "Charlene Viray", role: "Executive Advisor", was: "Marketing Director during the rebuild", program: "Diploma, Information Systems Security ’26" },
  { name: "Ashleen Sidhu", role: "Vice-President", was: "During the rebuild", program: "Diploma, Software Development ’25" },
  { name: "Natalie Yeung", role: "Event Coordinator", was: "During the rebuild", program: "Diploma, Software Development ’25" },
];

export default function Home() {
  return (
    <>
      <ShaderBackground />
      <Scene />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#2a0606]/45 px-4 py-2.5 backdrop-blur-xl">
          <a href="#top" className="flex items-center gap-3" aria-label="MegaByte, back to top">
            <LogoMark className="h-5 w-auto" />
            <span className="font-heading text-[0.7rem] tracking-[0.18em] text-brand-blush">MEGABYTE</span>
          </a>
          <ul className="hidden items-center gap-7 text-sm text-brand-blush/80 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <Button size="sm" nativeButton={false} render={<a href="#join" />}>
            Join the club
          </Button>
        </nav>
      </header>

      <main className="relative z-10">
        {/* Hero: copy left, the glass mark floats right (the canvas sits behind this layer). */}
        <section id="top" className="relative flex min-h-svh flex-col justify-end px-5 pb-10 pt-28 sm:px-8 md:justify-center md:pb-0">
          <div className="mx-auto w-full max-w-6xl">
            <div className="max-w-xl">
              <Reveal>
                <p className="font-mono text-sm tracking-[0.22em] text-brand-rose uppercase">SAIT’s student-led technology club</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-5 font-heading text-[clamp(2rem,5vw,4.1rem)] leading-[1.05] text-white uppercase">
                  Build something that stays.
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-brand-blush">
                  MegaByte creates new opportunities for SAIT students to learn, collaborate and grow on and beyond campus.
                </p>
              </Reveal>
              <Reveal delay={0.3} className="mt-9 flex flex-wrap items-center gap-3">
                <Button size="lg" nativeButton={false} render={<a href="#join" />} className="h-11 px-6">
                  Join the club
                </Button>
                <Button size="lg" variant="ghost" nativeButton={false} render={<a href="#story" />} className="h-11 px-5 text-brand-blush">
                  Our story
                </Button>
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.5} className="mx-auto mt-16 w-full max-w-6xl md:absolute md:inset-x-8 md:bottom-10 md:mt-0">
            <div className="flex flex-wrap gap-x-10 gap-y-3 border-t border-white/10 pt-5 font-mono text-xs tracking-[0.18em] text-brand-blush/70 uppercase">
              <span>President’s Student Leadership Award</span>
              <span>Hackathon with Enactus SAIT</span>
              <span>Funded by Saitsa</span>
            </div>
          </Reveal>
        </section>

        <TagQuote
          quote="The tech clubs before MegaByte, a lot of them kept dying out. But this is one of the bigger ones that has survived."
          name="Nida Aamir"
          role="President"
        />

        {/* Story: an editorial split, heading left, reading column right. */}
        <section id="story" className="px-5 py-32 sm:px-8 md:py-44">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
            <Reveal>
              <h2 className="font-heading text-[clamp(1.6rem,3.4vw,2.8rem)] leading-[1.1] text-white uppercase">
                Four women in tech brought it back.
              </h2>
            </Reveal>
            <div className="space-y-6 text-lg leading-relaxed text-brand-blush">
              <Reveal>
                <p>
                  MegaByte found its footing again with a four-person women-in-tech team facing a major transition. Most of
                  the previous executive team had graduated. They had little support and no prior experience.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Together, they pushed forward new ideas at SAIT that created a ripple effect, and built a community that
                  felt more like family than a student group.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <Badge variant="outline" className="h-auto border-brand-yellow/40 px-3 py-1.5 font-mono text-xs tracking-[0.14em] text-brand-yellow uppercase">
                  President’s Student Leadership Award
                </Badge>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Hackathon: the numbers are the headline. */}
        <section id="hackathon" className="px-5 py-28 sm:px-8 md:py-40">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="max-w-3xl font-heading text-[clamp(1.6rem,3.4vw,2.8rem)] leading-[1.1] text-white uppercase">
                The first hackathon on campus in years.
              </h2>
            </Reveal>
            <div className="mt-16 grid gap-10 sm:grid-cols-2 md:mt-24">
              <Reveal>
                <p className="font-heading text-[clamp(4rem,11vw,9rem)] leading-none text-brand-rose">
                  <CountUp to={60} suffix="+" />
                </p>
                <p className="mt-4 max-w-xs text-brand-blush">technology and business students in cross-functional teams</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="font-heading text-[clamp(4rem,11vw,9rem)] leading-none text-brand-teal">
                  <CountUp to={17} suffix="+" />
                </p>
                <p className="mt-4 max-w-xs text-brand-blush">industry mentors and judges</p>
              </Reveal>
            </div>
            <Separator className="my-16 bg-white/10 md:my-20" />
            <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
              <Reveal>
                <p className="text-lg leading-relaxed text-brand-blush">
                  Hosted with Enactus SAIT, a student-led social entrepreneurship club, and funded by the SAIT Students’
                  Association (Saitsa). The team was not sure anyone would come. Registration had to close, and judges were
                  added at the last minute so more students could take part.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <figure className="border-l-2 border-brand-rose/60 pl-6">
                  <blockquote className="text-2xl leading-snug font-medium text-white">“They took a chance on us, and we did it.”</blockquote>
                  <figcaption className="mt-4 font-mono text-xs tracking-[0.18em] text-brand-blush/80 uppercase">Nida Aamir · President</figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* What members get: three short rows, right-anchored for a change of rhythm. */}
        <section className="px-5 py-24 sm:px-8 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <p className="font-mono text-sm tracking-[0.22em] text-brand-rose uppercase">On our Discord and socials</p>
            </Reveal>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {["Mentorship", "Scholarships", "Job leads"].map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 0.08} className="flex items-baseline justify-between gap-6 py-7">
                    <span className="font-heading text-[clamp(1.3rem,3vw,2.2rem)] text-white uppercase">{item}</span>
                    <span className="font-mono text-xs text-brand-blush/60">{`</>`}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="team" className="px-5 py-28 sm:px-8 md:py-40">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="font-heading text-[clamp(1.6rem,3.4vw,2.8rem)] leading-[1.1] text-white uppercase">The team that rebuilt it</h2>
            </Reveal>
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.08}>
                  <Card className="h-full border border-white/10 bg-white/[0.04] backdrop-blur-md">
                    <CardHeader>
                      <Badge variant="secondary" className="w-fit font-mono text-[0.7rem] tracking-[0.12em] uppercase">
                        {m.role}
                      </Badge>
                      <CardTitle className="mt-6 text-xl text-white">{m.name}</CardTitle>
                      <CardDescription className="text-brand-blush/80">{m.was}</CardDescription>
                    </CardHeader>
                    <CardContent className="mt-auto text-sm text-brand-blush/70">{m.program}</CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Close: the glass tag returns and shuts above this copy. */}
        <section id="join" className="flex min-h-[115svh] flex-col items-center justify-end px-5 pb-24 text-center sm:px-8">
          <Reveal>
            <h2 className="font-heading text-[clamp(1.8rem,4.6vw,3.8rem)] leading-[1.05] text-white uppercase">Build something that stays.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-brand-blush">
              “We really want to build a club that outlasts us, has a legacy beyond us and has a more cemented place within SAIT.”
            </p>
            <p className="mt-3 font-mono text-xs tracking-[0.18em] text-brand-blush/70 uppercase">Nida Aamir · President</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {DISCORD_URL ? (
              <Button size="lg" nativeButton={false} render={<a href={DISCORD_URL} />} className="h-11 px-6">
                Join the Discord
              </Button>
            ) : (
              <Button size="lg" disabled className="h-11 px-6">
                Discord invite coming soon
              </Button>
            )}
            <Button size="lg" variant="outline" nativeButton={false} render={<a href={STORY_URL} target="_blank" rel="noreferrer" />} className="h-11 px-5">
              Read our story on SAIT.ca <ArrowUpRight />
            </Button>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-xs text-brand-blush/60">
          <span className="flex items-center gap-3">
            <LogoMark className="h-4 w-auto" />
            MegaByte · SAIT’s student-led technology club
          </span>
          <span className="font-mono tracking-[0.14em] uppercase">© 2026 MegaByte</span>
        </div>
      </footer>
    </>
  );
}
