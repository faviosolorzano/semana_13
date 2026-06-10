import { Tv, Swords, Users, Clock, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

interface Stat {
  icon: React.ElementType
  value: string
  numericValue: number
  label: string
  description: string
  detail: string
  progressValue: number
  progressClass: string
  badgeLabel: string
}

const STATS: Stat[] = [
  {
    icon: Tv,
    value: "444+",
    numericValue: 444,
    label: "Episodios Totales",
    description: "Entre Dragon Ball, Z, GT y Super",
    detail: "153 episodios de DB original, 291 de DBZ/Kai, 64 de DBGT y 131 de DBS",
    progressValue: 88,
    progressClass: "progress-orange",
    badgeLabel: "4 series",
  },
  {
    icon: Swords,
    value: "7",
    numericValue: 7,
    label: "Sagas Principales",
    description: "Cada una con antagonistas icónicos",
    detail: "Saiyan, Freezer, Cell, Majin Buu, Beerus, Golden Frieza, Tournament of Power",
    progressValue: 70,
    progressClass: "progress-yellow",
    badgeLabel: "DB + DBS",
  },
  {
    icon: Users,
    value: "80+",
    numericValue: 80,
    label: "Personajes Únicos",
    description: "Guerreros de todos los universos",
    detail: "Saiyans, Namekianos, Humanos, Androides, Majins, Dioses y más razas extraterrestres",
    progressValue: 60,
    progressClass: "progress-blue",
    badgeLabel: "12 universos",
  },
  {
    icon: Clock,
    value: "35+",
    numericValue: 35,
    label: "Años de Historia",
    description: "Desde 1984 hasta la actualidad",
    detail: "El manga de Akira Toriyama comenzó en 1984. Más de 35 años de aventuras ininterrumpidas",
    progressValue: 95,
    progressClass: "progress-violet",
    badgeLabel: "1984 →",
  },
]

export default function StatsSection() {
  return (
    <section id="stats" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-zinc-950/50 to-background pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, #f97316 1px, transparent 1px)", backgroundSize: "44px 44px" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <Badge variant="outline" className="mb-3 border-primary/25 bg-primary/6 text-primary text-xs uppercase tracking-widest">
            <TrendingUp className="size-3 mr-1" />
            Por los números
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">
            La Leyenda en Cifras
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        <Separator className="mt-16 bg-border/40" />
      </div>
    </section>
  )
}

function StatCard({ stat }: { stat: Stat }) {
  const Icon = stat.icon
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Card className="db-glow-orange cursor-default transition-all duration-300 hover:-translate-y-1.5 border-border/50 bg-card/80">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Icon className="size-5 text-primary" />
              </div>
              <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-wide">
                {stat.badgeLabel}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="pb-3">
            <div className="text-5xl font-black tabular-nums text-primary mb-1 leading-none">{stat.value}</div>
            <CardTitle className="text-sm font-bold text-foreground mb-0.5">{stat.label}</CardTitle>
            <CardDescription className="text-xs">{stat.description}</CardDescription>
          </CardContent>

          <CardFooter className="pt-0 flex-col items-start gap-2 bg-transparent border-0">
            <Progress value={stat.progressValue} className={`h-1.5 bg-muted/60 ${stat.progressClass}`} />
            <span className="text-[10px] text-muted-foreground">{stat.progressValue}% del potencial máximo</span>
          </CardFooter>
        </Card>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-[220px] text-center text-xs leading-relaxed">
        {stat.detail}
      </TooltipContent>
    </Tooltip>
  )
}
