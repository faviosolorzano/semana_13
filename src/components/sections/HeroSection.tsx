import { ChevronDown, Play, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const HERO_STATS = [
  { value: "444+", label: "Episodios" },
  { value: "7", label: "Sagas" },
  { value: "35+", label: "Años" },
  { value: "80+", label: "Personajes" },
]

/* Dragon Ball positions: [size, top%, left%, delay, opacity] */
const DB_CONFIGS: [number, string, string, string, number][] = [
  [1, "14%", "78%", "0s", 0.75],
  [2, "62%", "5%",  "1.4s", 0.5],
  [3, "28%", "88%", "2.1s", 0.4],
  [4, "72%", "88%", "0.7s", 0.45],
  [5, "18%", "12%", "1.8s", 0.3],
  [6, "82%", "18%", "3s",   0.35],
  [7, "45%", "92%", "0.3s", 0.28],
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-background to-background" />

      {/* Central ki glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/4 blur-[120px] animate-ki-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-yellow-400/5 blur-[60px] animate-ki-pulse" style={{ animationDelay: "1.2s" }} />

      {/* Expanding energy rings */}
      {[0, 1.2, 2.4].map((delay) => (
        <div
          key={delay}
          className="absolute top-1/2 left-1/2 w-[800px] h-[800px] rounded-full border border-primary/6 animate-energy-ring pointer-events-none"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(249,115,22,1) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating Dragon Balls */}
      {DB_CONFIGS.map(([stars, top, left, delay, opacity]) => (
        <DragonBall
          key={stars}
          stars={stars}
          className="absolute w-12 h-12 pointer-events-none animate-float"
          style={{ top, left, animationDelay: delay, opacity }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-24 pb-16">
        <Badge
          variant="outline"
          className="mb-8 gap-1.5 border-primary/30 bg-primary/8 text-primary px-4 py-1.5 text-xs font-bold uppercase tracking-widest animate-slide-up"
        >
          <Sparkles className="size-3" />
          El Universo Dragon Ball
        </Badge>

        <h1
          className="font-black uppercase tracking-tight leading-[0.88] mb-6 animate-slide-up select-none"
          style={{ animationDelay: "0.08s", fontSize: "clamp(3.8rem, 13vw, 8.5rem)" }}
        >
          <span className="block text-foreground animate-glow-pulse">DRAGON</span>
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #f97316 0%, #fde68a 45%, #f97316 100%)",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 50px rgba(249,115,22,0.65))",
              animation: "shimmer 3s ease-in-out infinite",
            }}
          >
            BALL
          </span>
        </h1>

        <p
          className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up"
          style={{ animationDelay: "0.16s" }}
        >
          La epopeya de <strong className="text-foreground font-semibold">Son Goku</strong> y sus aliados
          contra las amenazas más poderosas del universo. Sagas legendarias, transformaciones imposibles
          y un espíritu que nunca se rinde.
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-3 animate-slide-up"
          style={{ animationDelay: "0.24s" }}
        >
          <Button asChild size="lg" className="gap-2 font-bold px-8 shadow-2xl shadow-primary/30">
            <a href="#personajes">
              <Sparkles className="size-4" />
              Explorar Personajes
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 font-semibold px-8 border-border hover:border-primary/40 hover:bg-primary/6">
            <a href="#sagas">
              <Play className="size-4" />
              Ver Sagas
            </a>
          </Button>
        </div>

        {/* Stats row */}
        <div
          className="flex flex-wrap items-center justify-center gap-0 mt-14 animate-slide-up"
          style={{ animationDelay: "0.32s" }}
        >
          {HERO_STATS.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              <div className="text-center px-6 py-2">
                <div className="text-3xl md:text-4xl font-black text-primary tabular-nums">{stat.value}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-[0.25em] mt-0.5">{stat.label}</div>
              </div>
              {i < HERO_STATS.length - 1 && (
                <Separator orientation="vertical" className="h-8 bg-border/60" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#stats"
        aria-label="Siguiente sección"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/40 hover:text-primary transition-colors animate-bounce"
      >
        <ChevronDown className="size-7" />
      </a>
    </section>
  )
}

/* ─── Dragon Ball SVG Component ─────────────────────────────── */

const STAR_POSITIONS: Record<number, [number, number][]> = {
  1: [[50, 52]],
  2: [[35, 45], [65, 58]],
  3: [[50, 36], [33, 62], [67, 62]],
  4: [[33, 40], [67, 40], [33, 64], [67, 64]],
  5: [[50, 33], [27, 55], [73, 55], [36, 70], [64, 70]],
  6: [[27, 44], [50, 33], [73, 44], [27, 66], [50, 77], [73, 66]],
  7: [[50, 29], [27, 44], [73, 44], [50, 52], [27, 66], [73, 66], [50, 74]],
}

function DragonBall({
  stars,
  className,
  style,
}: {
  stars: number
  className?: string
  style?: React.CSSProperties
}) {
  const uid = `hero-db-${stars}`
  const pts = STAR_POSITIONS[stars] ?? STAR_POSITIONS[1]
  return (
    <div className={className} style={style}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id={uid} cx="37%" cy="29%" r="67%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="38%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#7c2d12" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="46" fill={`url(#${uid})`} />
        <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(251,191,36,0.35)" strokeWidth="1.5" />
        <ellipse cx="37" cy="32" rx="9" ry="6" fill="rgba(255,255,255,0.22)" transform="rotate(-22 37 32)" />
        {pts.map(([cx, cy], i) => (
          <text key={i} x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="11" fill="#7c2d12" fontWeight="900">★</text>
        ))}
      </svg>
    </div>
  )
}
