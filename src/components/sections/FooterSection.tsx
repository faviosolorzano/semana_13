import { Globe, Code2, Heart, Share2, ExternalLink } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const FOOTER_LINKS = [
  {
    title: "Universo",
    links: [
      { label: "Personajes", href: "#personajes" },
      { label: "Sagas", href: "#sagas" },
      { label: "Transformaciones", href: "#transformaciones" },
      { label: "Estadísticas", href: "#stats" },
    ],
  },
  {
    title: "Series",
    links: [
      { label: "Dragon Ball (1984)", href: "#" },
      { label: "Dragon Ball Z (1989)", href: "#" },
      { label: "Dragon Ball GT (1996)", href: "#" },
      { label: "Dragon Ball Super (2015)", href: "#" },
    ],
  },
  {
    title: "Explorar",
    links: [
      { label: "Torneo de Poder", href: "#sagas" },
      { label: "Planetas del Universo", href: "#" },
      { label: "Técnicas Legendarias", href: "#personajes" },
      { label: "Razas del Universo", href: "#personajes" },
    ],
  },
]

const SOCIAL = [
  { icon: Globe, label: "Web Oficial", tip: "Visita el sitio oficial de Dragon Ball" },
  { icon: Share2, label: "Compartir", tip: "Comparte esta página con amigos fans" },
  { icon: Code2, label: "Código fuente", tip: "Ver código fuente en GitHub" },
]

const DB_STARS = [1, 2, 3, 4, 5, 6, 7]

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden">
      <Separator className="bg-border/50" />

      {/* Top glow line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-32 bg-primary/4 blur-[80px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 group mb-4">
              <FooterBallSvg />
              <span className="font-black text-lg tracking-[0.15em] uppercase">
                <span className="text-primary">Dragon</span>
                <span className="text-foreground"> Ball</span>
              </span>
            </a>

            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              Una celebración del universo creado por{" "}
              <strong className="text-foreground">Akira Toriyama</strong>. Revive las batallas
              épicas y las transformaciones legendarias.
            </p>

            <div className="flex items-center gap-2 mb-5">
              <Badge variant="secondary" className="text-[10px] font-bold gap-1">
                <Heart className="size-2.5 text-red-400" />
                Hecho para fans
              </Badge>
              <Badge variant="outline" className="text-[10px] border-primary/25 text-primary">
                v2.0
              </Badge>
            </div>

            {/* Social buttons */}
            <div className="flex items-center gap-2">
              {SOCIAL.map(({ icon: Icon, label, tip }) => (
                <Tooltip key={label}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-8 border-border/60 hover:border-primary/40 hover:bg-primary/6 hover:text-primary"
                      aria-label={label}
                    >
                      <Icon className="size-3.5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">{tip}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map(({ title, links }) => (
            <div key={title}>
              <h4 className="text-foreground font-bold text-xs uppercase tracking-[0.2em] mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-muted-foreground hover:text-primary text-sm transition-colors flex items-center gap-1.5 group"
                    >
                      <ExternalLink className="size-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-border/40 mb-8" />

        {/* Dragon Balls row */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="text-muted-foreground/40 text-xs uppercase tracking-widest hidden sm:block">
            Las 7 Esferas del Dragón
          </span>
          <div className="flex items-center gap-2.5">
            {DB_STARS.map((stars) => (
              <Tooltip key={stars}>
                <TooltipTrigger asChild>
                  <div className="w-8 h-8 cursor-pointer hover:scale-125 transition-transform duration-200">
                    <MiniDbSvg stars={stars} />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top" className="text-xs">
                  Esfera de {stars} {stars === 1 ? "estrella" : "estrellas"}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
          <span className="text-muted-foreground/40 text-xs uppercase tracking-widest hidden sm:block">
            ¡Invoca al Dragón!
          </span>
        </div>

        {/* Creator credit */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Avatar size="sm">
              <AvatarFallback className="text-[10px] font-black bg-primary text-primary-foreground">AT</AvatarFallback>
            </Avatar>
            <p className="text-muted-foreground text-xs">
              En memoria de{" "}
              <strong className="text-foreground">Akira Toriyama</strong>
              {" "}(1955–2024) — Creador de Dragon Ball
            </p>
          </div>
          <p className="text-muted-foreground/60 text-xs">
            © 2026 Dragon Ball Fan Page
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterBallSvg() {
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8 drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]">
      <defs>
        <radialGradient id="footer-grad" cx="37%" cy="30%" r="66%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="40%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="16" fill="url(#footer-grad)" />
      <ellipse cx="13" cy="12" rx="5" ry="3.5" fill="rgba(255,255,255,0.22)" transform="rotate(-22 13 12)" />
      <text x="18" y="21" textAnchor="middle" fontSize="10" fill="#7c2d12" fontWeight="900">★</text>
    </svg>
  )
}

function MiniDbSvg({ stars }: { stars: number }) {
  const uid = `mini-db-${stars}`
  const fontSize = stars <= 3 ? "18" : stars <= 5 ? "13" : "10"
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <radialGradient id={uid} cx="37%" cy="29%" r="67%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="38%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${uid})`} />
      <ellipse cx="37" cy="32" rx="9" ry="6" fill="rgba(255,255,255,0.22)" transform="rotate(-22 37 32)" />
      <text x="50" y="55" textAnchor="middle" fontSize={fontSize} fill="#7c2d12" fontWeight="900">
        {"★".repeat(stars)}
      </text>
    </svg>
  )
}
