import { TrendingUp, Info } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

interface Transformation {
  stage: number
  name: string
  shortName: string
  multiplier: string
  powerPct: number
  accentColor: string
  progressClass: string
  description: string
  note: string
}

const TRANSFORMATIONS: Transformation[] = [
  {
    stage: 1, name: "Base", shortName: "Base",
    multiplier: "×1", powerPct: 5,
    accentColor: "#94a3b8", progressClass: "progress-slate",
    description: "Forma natural de un Saiyan. Ya supera a la mayoría de guerreros del universo.",
    note: "Nivel de poder base de Goku: ~10,000 (Saga Saiyan)",
  },
  {
    stage: 2, name: "Kaioken", shortName: "Kaioken",
    multiplier: "×20", powerPct: 14,
    accentColor: "#ef4444", progressClass: "progress-red",
    description: "Técnica del Señor Kaito. Multiplica el ki del cuerpo a costa de la vida misma.",
    note: "La versión Kaioken ×20 fue usada contra Freezer en Namek",
  },
  {
    stage: 3, name: "Super Saiyan", shortName: "SSJ",
    multiplier: "×50", powerPct: 38,
    accentColor: "#fbbf24", progressClass: "progress-yellow",
    description: "La legendaria transformación dorada. Cabello rubio, ojos verdes y ki desbordante.",
    note: "Alcanzada por primera vez en Namek al ver morir a Krillin",
  },
  {
    stage: 4, name: "Super Saiyan 2", shortName: "SSJ2",
    multiplier: "×100", powerPct: 52,
    accentColor: "#f59e0b", progressClass: "progress-yellow",
    description: "Electricidad azul rodea al guerrero. El doble de potencia que el Super Saiyan original.",
    note: "Gohan fue el primero. Goku la perfeccionó durante los 7 años de paz",
  },
  {
    stage: 5, name: "Super Saiyan 3", shortName: "SSJ3",
    multiplier: "×400", powerPct: 65,
    accentColor: "#f97316", progressClass: "progress-orange",
    description: "Cabello dorado hasta la cintura, cejas desaparecidas. Ki que agita la tierra entera.",
    note: "Drenaje de energía masivo. Solo mantenible por períodos cortos",
  },
  {
    stage: 6, name: "Super Saiyan God", shortName: "SSG",
    multiplier: "×3,000", powerPct: 76,
    accentColor: "#ef4444", progressClass: "progress-red",
    description: "Transformación divina roja. Ki de Dios que trasciende las limitaciones Saiyan.",
    note: "Ritual de 5 Saiyans puros. Cuerpo más delgado y ágil que SSJ3",
  },
  {
    stage: 7, name: "Super Saiyan Blue", shortName: "SSB",
    multiplier: "×30,000", powerPct: 87,
    accentColor: "#3b82f6", progressClass: "progress-blue",
    description: "Ki Dios combinado con la transformación Saiyan. Azul brillante de poder divino.",
    note: "Nombre oficial: SSJ God SS. Combinación de divinidad y fuerza Saiyan",
  },
  {
    stage: 8, name: "Ultra Instinto", shortName: "UI",
    multiplier: "∞", powerPct: 99,
    accentColor: "#c084fc", progressClass: "progress-violet",
    description: "El estado supremo del guerrero. El cuerpo actúa sin que la mente lo ordene. Perfección absoluta.",
    note: "Estado que los propios Ángeles y Dioses tardan eones en dominar",
  },
]

export default function TransformationsSection() {
  return (
    <section id="transformaciones" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-zinc-950/50 to-background pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[300px] bg-primary/3 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-3 border-primary/25 bg-primary/6 text-primary text-xs uppercase tracking-widest">
            <TrendingUp className="size-3 mr-1" />
            El poder de Goku
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-3">
            Las Transformaciones
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto">
            Cada forma rompe el límite anterior. De guerrero mortal a entidad que supera a los propios Dioses.
          </p>
        </div>

        {/* Horizontal ScrollArea */}
        <ScrollArea className="w-full pb-4">
          <div className="flex gap-4 pb-2 min-w-max px-0.5">
            {TRANSFORMATIONS.map((t) => (
              <TransformationCard key={t.stage} t={t} />
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="h-1.5 bg-muted/40 [&>div]:bg-primary/60" />
        </ScrollArea>

        {/* Power scale */}
        <div className="mt-8">
          <Card className="border-border/50 bg-card/80">
            <CardHeader className="pb-2 pt-4 px-5">
              <div className="flex items-center gap-2">
                <TrendingUp className="size-4 text-primary" />
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Escala de Poder Comparativa
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <Separator className="mb-4 bg-border/40" />
              <div className="relative h-5 rounded-full overflow-hidden bg-muted">
                <div
                  className="absolute inset-y-0 left-0 rounded-full w-full"
                  style={{
                    background: "linear-gradient(90deg, #94a3b8 0%, #ef4444 12%, #fbbf24 25%, #f59e0b 38%, #f97316 50%, #ef4444 62%, #3b82f6 75%, #c084fc 100%)",
                  }}
                />
                <div className="absolute inset-0 db-shimmer" />
              </div>
              <div className="flex justify-between mt-2">
                {TRANSFORMATIONS.map((t) => (
                  <Tooltip key={t.stage}>
                    <TooltipTrigger asChild>
                      <div className="flex flex-col items-center gap-0.5 cursor-help">
                        <div className="w-px h-2 bg-border/60" />
                        <span className="text-[9px] font-bold text-muted-foreground hidden sm:block" style={{ color: t.accentColor }}>
                          {t.shortName}
                        </span>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" className="text-xs">
                      <strong>{t.name}</strong>: {t.multiplier}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

function TransformationCard({ t }: { t: Transformation }) {
  return (
    <Card
      className="w-48 shrink-0 db-glow-orange group transition-all duration-300 hover:-translate-y-2 border-border/50 bg-card/90 overflow-hidden"
    >
      <div className="h-0.5 w-full" style={{ background: t.accentColor }} />

      {/* Aura visualization */}
      <div
        className="relative h-28 flex items-center justify-center overflow-hidden"
        style={{ background: `${t.accentColor}0a` }}
      >
        {/* Glow rings */}
        <div
          className="absolute w-20 h-20 rounded-full opacity-15 group-hover:opacity-30 transition-opacity animate-ki-pulse"
          style={{ background: `radial-gradient(circle, ${t.accentColor}, transparent 70%)` }}
        />
        <div
          className="absolute w-12 h-12 rounded-full opacity-20 group-hover:opacity-40 transition-opacity"
          style={{ background: `radial-gradient(circle, ${t.accentColor}, transparent 65%)` }}
        />

        {/* Stage circle */}
        <div
          className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center font-black text-lg border-2 text-white"
          style={{
            background: `linear-gradient(135deg, ${t.accentColor}50, ${t.accentColor}20)`,
            borderColor: `${t.accentColor}70`,
            boxShadow: `0 0 24px ${t.accentColor}40`,
          }}
        >
          {t.stage}
        </div>

        {/* Multiplier tooltip badge */}
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className="absolute top-2 right-2 text-[10px] font-black px-2 py-0.5 rounded-full cursor-help flex items-center gap-1"
              style={{ background: `${t.accentColor}20`, color: t.accentColor, border: `1px solid ${t.accentColor}40` }}
            >
              {t.multiplier}
              <Info className="size-2.5" />
            </div>
          </TooltipTrigger>
          <TooltipContent side="left" className="max-w-[200px] text-xs">
            {t.note}
          </TooltipContent>
        </Tooltip>
      </div>

      <CardContent className="p-3">
        <h3 className="font-black text-sm leading-tight mb-0.5" style={{ color: t.accentColor }}>
          {t.name}
        </h3>

        <Separator className="my-2 bg-border/40" />

        <div className="mb-2">
          <Progress value={t.powerPct} className={`h-1.5 bg-muted/50 ${t.progressClass}`} />
          <div className="flex justify-between mt-1">
            <span className="text-[9px] text-muted-foreground">Poder</span>
            <span className="text-[9px] font-bold" style={{ color: t.accentColor }}>{t.powerPct}%</span>
          </div>
        </div>

        <p className="text-[10px] text-muted-foreground leading-relaxed line-clamp-3">
          {t.description}
        </p>
      </CardContent>
    </Card>
  )
}
