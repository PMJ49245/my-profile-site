import { Zap, Shield, Palette, Code2, Smartphone, Globe } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: Zap,
    title: "빠른 성능",
    description:
      "Next.js 15 App Router와 React Server Components로 최고의 성능을 기본으로 제공합니다.",
  },
  {
    icon: Shield,
    title: "타입 안전성",
    description:
      "TypeScript로 빌드 시점에 오류를 잡아 안정적이고 신뢰할 수 있는 코드베이스를 유지합니다.",
  },
  {
    icon: Palette,
    title: "다크 모드",
    description:
      "next-themes로 시스템 설정을 따르는 완벽한 다크/라이트 모드를 기본으로 지원합니다.",
  },
  {
    icon: Code2,
    title: "shadcn/ui",
    description:
      "접근성을 고려한 고품질 UI 컴포넌트를 코드 소유권과 함께 즉시 사용할 수 있습니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 디자인",
    description:
      "모바일 퍼스트 TailwindCSS v4로 모든 화면 크기에 완벽하게 대응합니다.",
  },
  {
    icon: Globe,
    title: "SEO 최적화",
    description:
      "Next.js Metadata API로 검색 엔진 최적화가 구조적으로 기본 포함되어 있습니다.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            모든 것이 준비되어 있습니다
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            프로덕션에 필요한 모든 기능을 즉시 사용할 수 있는 구조로
            설계되었습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-200"
            >
              <CardHeader className="pb-2">
                <div className="mb-3 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
