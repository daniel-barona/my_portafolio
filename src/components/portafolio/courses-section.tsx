import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, CheckCircle2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

type Course = {
  name: string
  platform: string
  instructor: string
  year: string
  category: string
  certificate: boolean
  link: string
  skills: string[]
}

const courses: Course[] = [
  {
    name: "De Cero a Full Stack",
    platform: "Udemy",
    instructor: "Adrian Lisciotti",
    year: "2025",
    category: "Fullstack",
    certificate: true,
    link: "https://udemy-certificate.s3.amazonaws.com/image/UC-dfe7d0ab-521b-4065-90d9-29d1aec50e90.jpg",
    skills: ["PHP", "Laravel", "HTML", "Database"],
  },
  {
    name: "Prompt Design in Vertex AI Skill Badge",
    platform: "Google Cloud",
    instructor: "Google",
    year: "2025",
    category: "IA",
    certificate: true,
    link: "https://www.credly.com/badges/f36cc8b6-ac99-41a6-8cd6-3bee4791b314/public_url",
    skills: ["IA", "Gemini API's", "IA Generativa", "Prompts de Ingeria"],
  },
  {
    name: "Introduction to Data Science",
    platform: "Cisco",
    instructor: "Maximilian Schwarzmüller",
    year: "2026",
    category: "Data Science",
    certificate: true,
    link: "https://www.credly.com/badges/25bf6e6c-ef9a-40c6-8399-722b1a87b094/public_url",
    skills: ["Analisis de datos", "Reccolecion de datos", "Validacion de datos"],
  },
  {
    name: "Software Testing desde 0 : MasterClass todo en 1 con IA",
    platform: "Udemy",
    instructor: "Esteban Balvin",
    year: "2026",
    category: "QA",
    certificate: true,
    link: "https://udemy-certificate.s3.amazonaws.com/image/UC-e9babd01-3aa2-4b9f-a56a-01fc8eaef299.jpg",
    skills: ["QA", "Cypress", "Jira", "Testing API-REST"],
  },
  {
    name: "Python Essentials 2",
    platform: "Cisco",
    instructor: "Cisco",
    year: "2024",
    category: "Backend",
    certificate: true,
    link: "https://www.credly.com/badges/feee2ba1-8330-479c-ac87-ffce40ea3c3c/public_url",
    skills: ["Python", "Objetos", "Pip", "Polimorfismo", "Programacion Orientada a objetos"],
  },
  {
    name: "Python Essentials I",
    platform: "Cisco",
    instructor: "Cisco",
    year: "2024",
    category: "Backend",
    certificate: true,
    link: "https://www.credly.com/badges/433f6951-1d7a-49b5-9126-3c47eefa7f01/public_url",
    skills: ["Pensamiento Algoritmico", "Pensamiento analitico", "Python", "Desarollo"],
  },
  {
    name: "Introduction to GitHub Copilot",
    platform: "Coursera",
    instructor: "Microsoft",
    year: "2026",
    category: "IA",
    certificate: true,
    link: "https://www.coursera.org/account/accomplishments/verify/4334I6RQB62C",
    skills: ["Programación informática", "Instalación de software", "Ingeniería de prompts", "GitHub Copilot", "Configuración de sistemas"],
  },
  {
    name: "Fundamentos de la Inteligencia Artificial: Empezando con sistemas inteligentes",
    platform: "LinkedIn",
    instructor: "Laurence Moroney",
    year: "2026",
    category: "IA",
    certificate: true,
    link: "https://www.linkedin.com/learning/certificates/e8d87b8681dbf4e3ca99c59a3be7c7b80950c6dda78bfbbe7a4729b648e03716",
    skills: ["Aprendizaje automático", "IA generativa", "Inteligencia Artificial", "Fundamentos de IA", "Conocimiento de IA"],
  },
  {
    name: "Github para desarrolladores",
    platform: "LinkedIn",
    instructor: "Carlos Solis",
    year: "2026",
    category: "Desarrollo de software",
    certificate: true,
    link: "https://www.linkedin.com/learning/certificates/05b8533a557322d85f89507aa9d3f2108a3c9227319e063ff4f45544982b77da",
    skills: ["Desarrollo de software", "GitHub"],
  },
  {
    name: "Formación esencial en macOS Tahoe",
    platform: "LinkedIn",
    instructor: "Nicholas Brazzi",
    year: "2026",
    category: "Software",
    certificate: true,
    link: "https://www.linkedin.com/learning/certificates/36442046663728bc0e5f9502dce67d55c531778f3934a680a42a1326e0eb01d7",
    skills: ["Mac", "MacOs", "Inteligencia de Apple"],
  },
  {
    name: "Introducción a Linux",
    platform: "LinkedIn",
    instructor: "Scott Simpson",
    year: "2026",
    category: "Software",
    certificate: true,
    link: "https://www.linkedin.com/learning/certificates/e6a37052cdb48df5fc6b51ab524c4af891d44a2f4b26b7738965725ec3edeba9",
    skills: ["Linux"],
  },
  {
    name: "React: De cero a experto",
    platform: "Udemy",
    instructor: " Fernando Herrera",
    year: "2026",
    category: "Fullstack",
    certificate: true,
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-19f5eafc-19b1-4cc8-b341-0641e107a9a8.pdf",
    skills: ["React", "JavaScript", "TypeScript", "Front-end"],
  },
  {
    name: "AI Fundamentals: Language and Vision in AI",
    platform: "Cisco",
    instructor: "IBM SkillsBuild",
    year: "2026",
    category: "IA",
    certificate: true,
    link: "https://www.credly.com/badges/72297d41-2982-447f-ad09-e4064efd29f6",
    skills: ["Agentic AI", "Inteligencia Artificial", "Analisis de datos con IA", "Uso de IA"],
  },
  {
    name: "AI Fundamentals: Foundations for Understanding AI",
    platform: "Cisco",
    instructor: "IBM SkillsBuild",
    year: "2026",
    category: "IA",
    certificate: true,
    link: "https://www.credly.com/badges/3915be02-139a-45f5-9023-8a5e95acaa85",
    skills: ["Agentic AI", "Inteligencia Artificial", "Analisis de datos con IA", "Uso de IA", "Etica de la IA", "Pensamiento critico"],
  },
  {
    name: "Data Analytics Essentials",
    platform: "Cisco",
    instructor: "Cisco",
    year: "2026",
    category: "Data Science",
    certificate: true,
    link: "https://www.credly.com/badges/32e2f773-d970-4a52-a8dc-bc791686d5a3",
    skills: ["Analisis de datos", "historia de datos", "Excel", "Python", "Limpieza de datos"],
  },
  {
    name: "Data Science Essentials With Python",
    platform: "Cisco",
    instructor: "Cisco",
    year: "2026",
    category: "Data Science",
    certificate: true,
    link: "https://www.credly.com/badges/c2d3149e-7085-4cfa-a22e-3a94714775f2",
    skills: ["Analisis de datos", "historia de datos", "Excel", "SQL"],
  },
]

const categoryColors: Record<string, string> = {
  IA: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Fullstack: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  QA: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "Data Science": "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
  Backend: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  "Desarrollo de software": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
  Software: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
}

type ProviderFilter = {
  id: string
  label: string
  platforms: string[]
  color: string
  activeColor: string
  dot: string
}

const providerFilters: ProviderFilter[] = [
  {
    id: "all",
    label: "Todos",
    platforms: [],
    color: "border-border/70 bg-background/70 text-muted-foreground hover:border-foreground/20 hover:text-foreground",
    activeColor: "border-foreground/30 bg-foreground text-background shadow-sm",
    dot: "bg-foreground",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    platforms: ["LinkedIn"],
    color: "border-sky-200 bg-sky-50/70 text-sky-700 hover:border-sky-300 hover:bg-sky-50 dark:border-sky-900/60 dark:bg-sky-950/20 dark:text-sky-300",
    activeColor: "border-sky-600 bg-sky-600 text-white shadow-sm shadow-sky-600/20",
    dot: "bg-sky-500",
  },
  {
    id: "coursera",
    label: "Coursera",
    platforms: ["Coursera"],
    color: "border-blue-200 bg-blue-50/70 text-blue-700 hover:border-blue-300 hover:bg-blue-50 dark:border-blue-900/60 dark:bg-blue-950/20 dark:text-blue-300",
    activeColor: "border-blue-600 bg-blue-600 text-white shadow-sm shadow-blue-600/20",
    dot: "bg-blue-500",
  },
  {
    id: "epam",
    label: "EPAM Campus",
    platforms: ["EPAM Campus", "EPAM"],
    color: "border-emerald-200 bg-emerald-50/70 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50 dark:border-emerald-900/60 dark:bg-emerald-950/20 dark:text-emerald-300",
    activeColor: "border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/20",
    dot: "bg-emerald-500",
  },
  {
    id: "cisco",
    label: "Cisco NetAcad",
    platforms: ["Cisco", "Cisco NetAcad", "Cisco Networking Academy"],
    color: "border-cyan-200 bg-cyan-50/70 text-cyan-700 hover:border-cyan-300 hover:bg-cyan-50 dark:border-cyan-900/60 dark:bg-cyan-950/20 dark:text-cyan-300",
    activeColor: "border-cyan-600 bg-cyan-600 text-white shadow-sm shadow-cyan-600/20",
    dot: "bg-cyan-500",
  },
  {
    id: "udemy",
    label: "Udemy",
    platforms: ["Udemy"],
    color: "border-violet-200 bg-violet-50/70 text-violet-700 hover:border-violet-300 hover:bg-violet-50 dark:border-violet-900/60 dark:bg-violet-950/20 dark:text-violet-300",
    activeColor: "border-violet-600 bg-violet-600 text-white shadow-sm shadow-violet-600/20",
    dot: "bg-violet-500",
  },
  
]

export function CoursesSection() {
  const [selectedProvider, setSelectedProvider] = useState<string>("all")

  const activeFilter =
    providerFilters.find((filter) => filter.id === selectedProvider) ?? providerFilters[0]

  const filteredCourses =
    selectedProvider === "all"
      ? courses
      : courses.filter((course) => activeFilter.platforms.includes(course.platform))

  return (
    <section id="cursos" className="py-16">
      <div className="rounded-[2rem] border border-border/70 bg-card/90 p-5 shadow-xl shadow-foreground/5 md:p-6">
        <div className="mb-7 flex items-center gap-3">
          <div className="rounded-xl bg-primary p-2.5 text-primary-foreground shadow-sm">
            <BookOpen className="size-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Cursos</h2>
            <p className="text-sm text-muted-foreground">Formación continua y certificaciones</p>
          </div>
        </div>

        <div className="mb-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Plataforma
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {providerFilters.map((filter) => {
              const isActive = selectedProvider === filter.id
              const count =
                filter.id === "all"
                  ? courses.length
                  : courses.filter((course) => filter.platforms.includes(course.platform)).length

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedProvider(filter.id)}
                  aria-pressed={isActive}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive ? filter.activeColor : filter.color
                  }`}
                >
                  <span
                    className={`size-2 rounded-full ${isActive ? "bg-current" : filter.dot}`}
                    aria-hidden="true"
                  />
                  <span>{filter.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                      isActive
                        ? "bg-white/20 text-current"
                        : "bg-background/80 text-muted-foreground dark:bg-background/40"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course, index) => (
              <Card
                key={`${course.name}-${index}`}
                className="flex min-h-64 flex-col rounded-2xl border border-border/60 bg-background/85 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-foreground/10"
              >
                <CardHeader className="pb-2">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${categoryColors[course.category] ?? "bg-muted text-muted-foreground"}`}
                    >
                      {course.category}
                    </span>
                    <span className="shrink-0 rounded-full bg-muted/60 px-2.5 py-1 text-xs text-muted-foreground">
                      {course.year}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-semibold leading-snug">
                    {course.name}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {course.platform} · {course.instructor}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-5">
                  <div className="flex flex-wrap gap-1.5">
                    {course.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="rounded-full text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-4">
                    {course.certificate ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-primary">
                        <CheckCircle2 className="size-3.5" />
                        Certificado
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">En progreso</span>
                    )}
                    <Button variant="ghost" size="sm" asChild className="h-9 px-3 text-xs">
                      <a href={course.link} target="_blank" rel="noopener noreferrer">
                        Ver
                        <ExternalLink data-icon="inline-end" className="size-3" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border/80 bg-background/60 px-6 py-10 text-center">
            <p className="text-sm font-medium text-foreground">
              No hay cursos registrados en {activeFilter.label} todavía.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Selecciona otra plataforma o vuelve a &quot;Todos&quot; para ver el resto.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
