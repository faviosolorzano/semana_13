import { Zap, Shield, Skull, Users } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarBadge } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
import { Separator } from "@/components/ui/separator"

interface Character {
  id: string
  name: string
  title: string
  race: string
  powerLabel: string
  powerPct: number
  technique: string
  techniqueDesc: string
  initial: string
  tier: string
  accentColor: string
  progressClass: string
  backstory: string
  debut: string
}

const HEROES: Character[] = [
  {
    id: "goku", name: "Son Goku", title: "El Guerrero Legendario", race: "Saiyan",
    powerLabel: "150,000,000", powerPct: 95,
    technique: "Kamehameha", techniqueDesc: "Ola de energía ki concentrada que puede destruir planetas enteros. Aprendida del Maestro Roshi.",
    initial: "G", tier: "S", accentColor: "#f97316", progressClass: "progress-orange",
    backstory: "El último guerrero Saiyan enviado a la Tierra como bebé. Criado por el abuelo Son Gohan, se convirtió en el más grande héroe del universo.",
    debut: "Dragon Ball (1984)",
  },
  {
    id: "gohan", name: "Son Gohan", title: "El Gran Guerrero", race: "Medio Saiyan",
    powerLabel: "200,000,000", powerPct: 91,
    technique: "Masenko Ha", techniqueDesc: "Potente ráfaga de ki disparada con las dos manos sobre la cabeza. Técnica del linaje Son.",
    initial: "GH", tier: "S", accentColor: "#a855f7", progressClass: "progress-purple",
    backstory: "Hijo de Goku con un potencial oculto que superó a todos. Fue el primer Super Saiyan 2 al desatar su furia para vencer a Cell.",
    debut: "Dragon Ball Z (1989)",
  },
  {
    id: "vegeta", name: "Vegeta", title: "Príncipe Saiyan", race: "Saiyan",
    powerLabel: "120,000,000", powerPct: 88,
    technique: "Final Flash", techniqueDesc: "Devastador cañón de energía que puede arrasar planetas. Cargado lentamente para máxima potencia.",
    initial: "V", tier: "S", accentColor: "#3b82f6", progressClass: "progress-blue",
    backstory: "Orgulloso príncipe de la raza Saiyan. Su rivalidad con Goku lo llevó a superar su propio pasado y convertirse en héroe.",
    debut: "Dragon Ball Z (1989)",
  },
  {
    id: "krillin", name: "Krillin", title: "El Humano más Fuerte", race: "Humano",
    powerLabel: "75,000", powerPct: 42,
    technique: "Kienzan", techniqueDesc: "Disco de energía afilado como una cuchilla capaz de cortar casi cualquier material.",
    initial: "K", tier: "A", accentColor: "#ef4444", progressClass: "progress-red",
    backstory: "Mejor amigo de Goku y el ser humano más poderoso de la Tierra. Su valentía supera su nivel de poder en cada batalla.",
    debut: "Dragon Ball (1984)",
  },
]

const VILLAINS: Character[] = [
  {
    id: "freezer", name: "Freezer", title: "El Tirano del Universo", race: "Ice-jin",
    powerLabel: "120,000,000", powerPct: 86,
    technique: "Death Ball", techniqueDesc: "Esfera de energía oscura capaz de destruir planetas completos. Su técnica más poderosa y temida.",
    initial: "F", tier: "S", accentColor: "#8b5cf6", progressClass: "progress-violet",
    backstory: "El emperador de la galaxia responsable de la destrucción del planeta Vegeta. Cruel y despiadado, su poder aterró al universo.",
    debut: "Dragon Ball Z (1990)",
  },
  {
    id: "cell", name: "Cell", title: "El Ser Perfecto", race: "Bio-Artificial",
    powerLabel: "150,000,000", powerPct: 84,
    technique: "Solar Kamehameha", techniqueDesc: "Kamehameha potenciada con el ADN combinado de Goku, Vegeta y Piccolo. Podría vaporizar el sistema solar.",
    initial: "C", tier: "S", accentColor: "#22c55e", progressClass: "progress-green",
    backstory: "Ser biológico creado por el Dr. Gero que absorbió a los androides para alcanzar la perfección. Organizó los Juegos de Cell.",
    debut: "Dragon Ball Z (1992)",
  },
  {
    id: "buu", name: "Majin Buu", title: "El Mal Primigenio", race: "Majin",
    powerLabel: "???", powerPct: 88,
    technique: "Candy Beam", techniqueDesc: "Rayo de transformación que convierte cualquier objeto o ser en caramelo o alimento para ser consumido.",
    initial: "B", tier: "S", accentColor: "#ec4899", progressClass: "progress-pink",
    backstory: "Ser mágico de poder incalculable despertado por Babidi. Capaz de regenerarse de cualquier daño y absorber el poder de sus rivales.",
    debut: "Dragon Ball Z (1994)",
  },
  {
    id: "broly", name: "Broly", title: "El Super Saiyan Legendario", race: "Saiyan Legendario",
    powerLabel: "∞", powerPct: 96,
    technique: "Eraser Cannon", techniqueDesc: "Bolas de energía verde de poder inmensurable que aumentan con la rabia. Destrucción pura e incontrolable.",
    initial: "BR", tier: "S", accentColor: "#10b981", progressClass: "progress-green",
    backstory: "Saiyan nacido con un nivel de poder colosal. Su poder crece sin límite con la rabia, convirtiéndolo en la amenaza más incontrolable.",
    debut: "Dragon Ball Z: El Super Saiyan Legendario (1993)",
  },
]

const ALLIES: Character[] = [
  {
    id: "piccolo", name: "Piccolo", title: "El Gran Maestro", race: "Namekiano",
    powerLabel: "1,000,000", powerPct: 68,
    technique: "Makankosappo", techniqueDesc: "Rayo perforante girado a velocidad extrema que puede atravesar casi cualquier defensa. Técnica mortal.",
    initial: "P", tier: "A", accentColor: "#22c55e", progressClass: "progress-green",
    backstory: "Antiguo villano convertido en el más leal aliado. Mentor de Gohan y guardián de la Tierra. Su crecimiento como persona es paralelo al de guerrero.",
    debut: "Dragon Ball Z (1989)",
  },
  {
    id: "trunks", name: "Trunks", title: "El Guerrero del Futuro", race: "Medio Saiyan",
    powerLabel: "200,000,000", powerPct: 87,
    technique: "Burning Attack", techniqueDesc: "Esfera de ki disparada con un movimiento rápido de manos. Técnica característica de Trunks del futuro.",
    initial: "T", tier: "S", accentColor: "#8b5cf6", progressClass: "progress-violet",
    backstory: "Viajero del tiempo del futuro apocalíptico. Hijo de Vegeta y Bulma, vino al pasado para advertir sobre la amenaza de los androides.",
    debut: "Dragon Ball Z (1992)",
  },
  {
    id: "bulma", name: "Bulma", title: "La Genio Científica", race: "Humana",
    powerLabel: "IQ 180+", powerPct: 20,
    technique: "Máquina del Tiempo", techniqueDesc: "Invento más revolucionario de la humanidad. Permite viajar al pasado y futuro, alterando el curso de la historia.",
    initial: "BL", tier: "B", accentColor: "#06b6d4", progressClass: "progress-cyan",
    backstory: "La mente más brillante del planeta. Inventora del Radar de Dragon Balls, la Máquina del Tiempo y fundadora de la Corporación Brief.",
    debut: "Dragon Ball (1984)",
  },
  {
    id: "c18", name: "C-18", title: "La Androide Invencible", race: "Androide",
    powerLabel: "∞", powerPct: 75,
    technique: "Infinity Bullet", techniqueDesc: "Ráfaga de disparos de energía ki concentrada. Su poder no se agota al ser un ser artificial.",
    initial: "18", tier: "A", accentColor: "#fbbf24", progressClass: "progress-yellow",
    backstory: "Humana convertida en androide por el Dr. Gero. Con un poder inagotable e ilimitado, encontró la paz como esposa de Krillin y madre.",
    debut: "Dragon Ball Z (1992)",
  },
]

const TABS = [
  { value: "heroes", label: "Héroes", icon: Shield, characters: HEROES },
  { value: "villanos", label: "Villanos", icon: Skull, characters: VILLAINS },
  { value: "aliados", label: "Aliados", icon: Users, characters: ALLIES },
]

export default function CharactersSection() {
  return (
    <section id="personajes" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-zinc-950/30 to-background pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-3 border-primary/25 bg-primary/6 text-primary text-xs uppercase tracking-widest">
            <Users className="size-3 mr-1" />
            Conoce a los guerreros
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-3">
            Personajes Legendarios
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto">
            Héroes que nunca se rinden, villanos que aterraron al universo y aliados que cambiaron el destino.
          </p>
        </div>

        <Tabs defaultValue="heroes" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-card/80 border border-border/60 p-1 h-auto gap-1">
              {TABS.map(({ value, label, icon: Icon }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="flex items-center gap-1.5 px-5 py-2 text-sm font-bold data-active:bg-primary data-active:text-primary-foreground rounded-md transition-all"
                >
                  <Icon className="size-3.5" />
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {TABS.map(({ value, characters }) => (
            <TabsContent key={value} value={value}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {characters.map((char) => (
                  <CharacterCard key={char.id} char={char} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

function CharacterCard({ char }: { char: Character }) {
  return (
    <Card className="db-glow-orange group transition-all duration-300 hover:-translate-y-2 border-border/50 bg-card/90 overflow-hidden">
      {/* Colored top accent */}
      <div className="h-0.5 w-full" style={{ background: char.accentColor }} />

      <CardHeader className="pb-0 pt-4">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <Avatar className="size-14 shrink-0 ring-2 ring-border group-hover:ring-primary/40 transition-all" size="lg">
            <AvatarFallback
              className="text-base font-black text-white"
              style={{ background: `linear-gradient(135deg, ${char.accentColor}, ${char.accentColor}88)` }}
            >
              {char.initial}
            </AvatarFallback>
            <AvatarBadge
              className="text-[9px] font-black size-4 text-white flex items-center justify-center"
              style={{ background: char.tier === "S" ? "#f97316" : char.tier === "A" ? "#3b82f6" : "#6b7280" }}
            >
              {char.tier}
            </AvatarBadge>
          </Avatar>

          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-black text-foreground leading-tight truncate">{char.name}</CardTitle>
            <p className="text-[11px] font-semibold mt-0.5 truncate" style={{ color: char.accentColor }}>
              {char.title}
            </p>
            <Badge variant="secondary" className="mt-1.5 text-[10px] h-4 font-semibold">{char.race}</Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-3 pb-3">
        <Separator className="mb-3 bg-border/40" />

        {/* Power level */}
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Zap className="size-3" style={{ color: char.accentColor }} />
            Nivel de poder
          </div>
          <span className="text-xs font-bold tabular-nums" style={{ color: char.accentColor }}>
            {char.powerLabel}
          </span>
        </div>
        <Progress value={char.powerPct} className={`h-1.5 mb-4 bg-muted/50 ${char.progressClass}`} />

        {/* Technique with HoverCard */}
        <HoverCard openDelay={200} closeDelay={100}>
          <HoverCardTrigger asChild>
            <button
              className="w-full text-center text-[11px] font-bold py-1.5 rounded-lg border cursor-help transition-all hover:brightness-110"
              style={{
                background: `${char.accentColor}12`,
                borderColor: `${char.accentColor}30`,
                color: char.accentColor,
              }}
            >
              ⚡ {char.technique}
            </button>
          </HoverCardTrigger>
          <HoverCardContent className="w-72 bg-card/95 border-border/60 backdrop-blur-xl">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: char.accentColor }} />
                <h4 className="font-bold text-sm text-foreground">{char.technique}</h4>
              </div>
              <Separator className="bg-border/40" />
              <p className="text-xs text-muted-foreground leading-relaxed">{char.techniqueDesc}</p>
              <Separator className="bg-border/40" />
              <p className="text-xs text-muted-foreground leading-relaxed">{char.backstory}</p>
              <div className="flex items-center gap-1.5">
                <Badge variant="outline" className="text-[10px] border-border/60">{char.debut}</Badge>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>

        <CardDescription className="text-[11px] mt-3 line-clamp-2 leading-relaxed">
          {char.backstory}
        </CardDescription>
      </CardContent>
    </Card>
  )
}
