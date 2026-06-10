import { useState } from "react"
import { Menu, X, Zap, Users, Swords, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"

interface NavbarProps {
  scrolled: boolean
}

const NAV_LINKS = [
  { label: "Personajes", href: "#personajes", icon: Users, tip: "Héroes, villanos y aliados del universo DB" },
  { label: "Sagas", href: "#sagas", icon: Swords, tip: "Las grandes historias de Dragon Ball Z y Super" },
  { label: "Transformaciones", href: "#transformaciones", icon: Sparkles, tip: "Evoluciones de poder de Son Goku" },
]

export default function Navbar({ scrolled }: NavbarProps) {
  const [open, setOpen] = useState(false)

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-2xl shadow-black/60"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0 group">
          <DbBallLogo />
          <span className="font-black text-lg tracking-[0.15em] uppercase leading-none">
            <span className="text-primary">Dragon</span>
            <span className="text-foreground"> Ball</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href, icon: Icon, tip }) => (
            <Tooltip key={href}>
              <TooltipTrigger asChild>
                <a
                  href={href}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                >
                  <Icon className="size-3.5" />
                  {label}
                </a>
              </TooltipTrigger>
              <TooltipContent side="bottom">{tip}</TooltipContent>
            </Tooltip>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Separator orientation="vertical" className="h-5" />
          <Button asChild size="sm" className="gap-1.5 font-bold shadow-lg shadow-primary/25">
            <a href="#personajes">
              <Zap className="size-3.5" />
              Explorar
            </a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border px-4 pb-4 space-y-1">
          {NAV_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
            >
              <Icon className="size-4 text-primary" />
              {label}
            </a>
          ))}
          <Separator className="my-2" />
          <Button asChild className="w-full gap-2 font-bold">
            <a href="#personajes" onClick={() => setOpen(false)}>
              <Zap className="size-4" />
              Explorar Ahora
            </a>
          </Button>
        </div>
      )}
    </header>
  )
}

function DbBallLogo() {
  return (
    <svg
      viewBox="0 0 44 44"
      className="w-9 h-9 drop-shadow-[0_0_10px_rgba(249,115,22,0.7)] group-hover:drop-shadow-[0_0_18px_rgba(249,115,22,0.9)] transition-all"
    >
      <defs>
        <radialGradient id="logo-grad" cx="36%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="42%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
      </defs>
      <circle cx="22" cy="22" r="20" fill="url(#logo-grad)" />
      <circle cx="22" cy="22" r="20" fill="none" stroke="rgba(251,191,36,0.4)" strokeWidth="1" />
      <ellipse cx="16" cy="15" rx="7" ry="5" fill="rgba(255,255,255,0.22)" transform="rotate(-25 16 15)" />
      <text x="22" y="25" textAnchor="middle" fontSize="13" fill="#7c2d12" fontWeight="900">★</text>
    </svg>
  )
}
