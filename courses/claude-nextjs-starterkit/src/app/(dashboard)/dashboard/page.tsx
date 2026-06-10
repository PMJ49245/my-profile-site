import type { Metadata } from "next"
import { Users, DollarSign, TrendingUp, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "대시보드",
}

const stats = [
  {
    title: "총 사용자",
    value: "1,234",
    icon: Users,
    delta: "+12%",
    deltaLabel: "이번 달",
  },
  {
    title: "월 매출",
    value: "₩3,200,000",
    icon: DollarSign,
    delta: "+8.1%",
    deltaLabel: "지난 달 대비",
  },
  {
    title: "페이지뷰",
    value: "48,230",
    icon: TrendingUp,
    delta: "+23%",
    deltaLabel: "이번 주",
  },
  {
    title: "활성 세션",
    value: "89",
    icon: Activity,
    delta: "+5",
    deltaLabel: "현재",
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">개요</h2>
        <p className="text-muted-foreground">오늘의 주요 지표입니다.</p>
      </div>

      {/* 통계 카드 그리드 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ title, value, icon: Icon, delta, deltaLabel }) => (
          <Card key={title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{value}</div>
              <div className="flex items-center gap-1 mt-1">
                <Badge variant="secondary" className="text-xs font-medium">
                  {delta}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {deltaLabel}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 추가 콘텐츠 영역 예시 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {["새 사용자가 가입했습니다", "결제가 완료되었습니다", "새 댓글이 등록되었습니다"].map(
                (item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>빠른 통계</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { label: "전환율", value: "3.2%" },
                { label: "평균 세션 시간", value: "4분 32초" },
                { label: "이탈률", value: "42.1%" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
