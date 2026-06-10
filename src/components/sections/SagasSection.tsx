import { Tv, Calendar, Sword, Star } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

interface Saga {
  id: string
  name: string
  subtitle: string
  year: string
  episodes: number
  totalEps: number
  antagonist: string
  description: string
  milestone: string
  accentColor: string
  progressClass: string
  tier: string
}

const DBZ_SAGAS: Saga[] = [
  {
    id: "saiyan", name: "Saga Saiyan", subtitle: "La Amenaza Extraterrestre",
    year: "1989", episodes: 35, totalEps: 278,
    antagonist: "Raditz / Nappa / Vegeta",
    description: "La Tierra recibe su primera gran amenaza espacial. Raditz, el hermano de Goku, revela la verdad sobre su origen Saiyan. Una batalla que cobraría el mayor precio posible.",
    milestone: "Primera muerte de Goku — Goku alcanza 8,000 de poder",
    accentColor: "#f97316", progressClass: "progress-orange", tier: "Clásica",
  },
  {
    id: "freezer", name: "Saga Freezer", subtitle: "La Batalla por Namek",
    year: "1990", episodes: 67, totalEps: 278,
    antagonist: "Ginew / Freezer",
    description: "Los guerreros Z viajan al planeta Namek para revivir a los caídos. Allí los espera el ser más poderoso del universo conocido: el tirano Freezer en toda su gloria.",
    milestone: "Goku se convierte en Super Saiyan — Namek explota",
    accentColor: "#a855f7", progressClass: "progress-purple", tier: "Icónica",
  },
  {
    id: "cell", name: "Saga Cell", subtitle: "Los Juegos de Cell",
    year: "1992", episodes: 78, totalEps: 278,
    antagonist: "Androides 17, 18 / Cell",
    description: "Los androides del Dr. Gero devastan el mundo. Surge Cell, un ser biológico perfecto creado con el ADN de los mejores guerreros. Solo el poder oculto de Gohan puede detenerlo.",
    milestone: "Gohan alcanza Super Saiyan 2 — Cell autodestruye",
    accentColor: "#22c55e", progressClass: "progress-green", tier: "Épica",
  },
  {
    id: "buu", name: "Saga Majin Buu", subtitle: "El Mal Primigenio",
    year: "1994", episodes: 98, totalEps: 278,
    antagonist: "Babidi / Dabra / Majin Buu",
    description: "El mago Babidi despierta a Majin Buu, un ser de poder incalculable. Los guerreros deben alcanzar nuevas transformaciones y unir sus fuerzas para salvar toda la existencia.",
    milestone: "Goku alcanza SSJ3 — Gohan Mystic — Fusión Vegeto",
    accentColor: "#ec4899", progressClass: "progress-pink", tier: "Definitiva",
  },
]

const DBS_SAGAS: Saga[] = [
  {
    id: "beerus", name: "El Dios de la Destrucción", subtitle: "Batalla de los Dioses",
    year: "2015", episodes: 14, totalEps: 131,
    antagonist: "Beerus",
    description: "El Dios de la Destrucción Beerus despierta en busca del Super Saiyan God. Goku debe alcanzar un nuevo estado de poder divino para enfrentarse a una entidad que trasciende todo lo conocido.",
    milestone: "Goku alcanza Super Saiyan God",
    accentColor: "#8b5cf6", progressClass: "progress-violet", tier: "Nueva era",
  },
  {
    id: "golden", name: "La Resurrección de F", subtitle: "El Regreso del Tirano",
    year: "2015", episodes: 13, totalEps: 131,
    antagonist: "Freezer Dorado",
    description: "Freezer resurge con una nueva transformación dorada fruto de 4 meses de entrenamiento. Goku y Vegeta responden con el poder divino de Super Saiyan Blue.",
    milestone: "Goku y Vegeta alcanzan SSJ Blue",
    accentColor: "#fbbf24", progressClass: "progress-yellow", tier: "Regreso",
  },
  {
    id: "u6", name: "Torneo del Universo 6", subtitle: "Guerreros de otro Universo",
    year: "2016", episodes: 17, totalEps: 131,
    antagonist: "Hit / Kabe / Frost",
    description: "Beerus acepta el reto de su hermano Champa en un torneo entre universos. Goku se enfrenta al asesino Hit y descubre el Kaioken combinado con SSJ Blue.",
    milestone: "SSJ Blue Kaioken — Vegeta perfecciona SSJ Blue",
    accentColor: "#06b6d4", progressClass: "progress-cyan", tier: "Universos",
  },
  {
    id: "top", name: "Torneo de Poder", subtitle: "Todo o Nada",
    year: "2018", episodes: 55, totalEps: 131,
    antagonist: "Jiren el Gris",
    description: "El gran multiversal. 8 universos, 80 guerreros, una sola regla: el universo perdedor es borrado. Goku deberá alcanzar el estado más elevado jamás visto: Ultra Instinto.",
    milestone: "Goku alcanza Ultra Instinto — Universo 7 sobrevive",
    accentColor: "#c084fc", progressClass: "progress-violet", tier: "Cumbre",
  },
]

const SERIES_TABS = [
  { value: "dbz", label: "Dragon Ball Z", sagas: DBZ_SAGAS },
  { value: "dbs", label: "Dragon Ball Super", sagas: DBS_SAGAS },
]

export default function SagasSection() {
  return (
    <section id="sagas" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-zinc-950/40 to-background pointer-events-none" />
      <div className="absolute left-0 top-1/3 w-80 h-80 bg-primary/4 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute right-0 bottom-1/3 w-80 h-80 bg-purple-500/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-3 border-primary/25 bg-primary/6 text-primary text-xs uppercase tracking-widest">
            <Sword className="size-3 mr-1" />
            La historia continúa
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-3">
            Las Grandes Sagas
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto">
            Cada saga trajo nuevas amenazas, nuevas transformaciones y límites que parecían insuperables.
          </p>
        </div>

        <Tabs defaultValue="dbz">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-card/80 border border-border/60 p-1 h-auto gap-1">
              {SERIES_TABS.map(({ value, label }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="px-6 py-2 text-sm font-bold data-active:bg-primary data-active:text-primary-foreground rounded-md transition-all"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {SERIES_TABS.map(({ value, sagas }) => (
            <TabsContent key={value} value={value}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {sagas.map((saga) => (
                  <SagaCard key={saga.id} saga={saga} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

function SagaCard({ saga }: { saga: Saga }) {
  const pct = Math.round((saga.episodes / saga.totalEps) * 100)

  return (
    <Card className="db-glow-orange group transition-all duration-300 hover:-translate-y-1.5 border-border/50 bg-card/90 overflow-hidden">
      {/* Colored top bar */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${saga.accentColor}, ${saga.accentColor}60)` }} />

      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Badge variant="outline" className="text-[10px] border-border/60">
                <Calendar className="size-2.5 mr-1" />
                {saga.year}
              </Badge>
              <Badge
                variant="secondary"
                className="text-[10px] font-bold"
                style={{ background: `${saga.accentColor}18`, color: saga.accentColor, borderColor: `${saga.accentColor}30` }}
              >
                <Star className="size-2.5 mr-1" />
                {saga.tier}
              </Badge>
            </div>
            <CardTitle className="text-xl font-black text-foreground">{saga.name}</CardTitle>
            <p className="text-xs font-semibold mt-0.5" style={{ color: saga.accentColor }}>{saga.subtitle}</p>
          </div>
          <div className="flex items-center gap-1.5 bg-secondary border border-border/60 rounded-lg px-2.5 py-1.5 text-xs shrink-0">
            <Tv className="size-3 text-muted-foreground" />
            <span className="font-bold text-foreground">{saga.episodes}</span>
            <span className="text-muted-foreground">eps</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
          <Sword className="size-3" />
          <span>Antagonista:</span>
          <span className="font-semibold text-foreground">{saga.antagonist}</span>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <Separator className="mb-3 bg-border/40" />
        <CardDescription className="text-xs leading-relaxed mb-4">{saga.description}</CardDescription>

        {/* Progress: episodes as fraction of series */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span>Duración relativa</span>
            <span className="font-bold" style={{ color: saga.accentColor }}>{saga.episodes} / {saga.totalEps} eps</span>
          </div>
          <Progress value={pct} className={`h-2 bg-muted/50 ${saga.progressClass}`} />
        </div>
      </CardContent>

      <CardFooter className="border-t border-border/40">
        <div
          className="flex items-center gap-2 w-full rounded-lg px-3 py-2"
          style={{ background: `${saga.accentColor}0c`, border: `1px solid ${saga.accentColor}22` }}
        >
          <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: saga.accentColor }} />
          <p className="text-[11px] font-semibold leading-relaxed" style={{ color: saga.accentColor }}>
            {saga.milestone}
          </p>
        </div>
      </CardFooter>
    </Card>
  )
}
