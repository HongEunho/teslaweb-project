import { Car, Github, Mail, MapPin, Heart, Info, Smartphone, Monitor } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/navigation";

export default function AboutPage() {
  const features = [
    {
      icon: MapPin,
      title: "목적지 전송",
      description: "웹에서 입력한 목적지를 테슬라 차량으로 전송 (시뮬레이션)"
    },
    {
      icon: Heart,
      title: "즐겨찾기",
      description: "자주 가는 장소를 저장하고 빠르게 재사용"
    },
    {
      icon: Car,
      title: "최근 목적지",
      description: "최근에 전송한 목적지 3개를 자동으로 저장"
    },
    {
      icon: Smartphone,
      title: "반응형 디자인",
      description: "모바일과 데스크톱에서 모두 최적화된 사용자 경험"
    }
  ];

  const techStack = [
    { name: "Next.js 14", description: "React 기반 풀스택 프레임워크" },
    { name: "TypeScript", description: "타입 안전성을 위한 정적 타입 검사" },
    { name: "Tailwind CSS", description: "유틸리티 우선 CSS 프레임워크" },
    { name: "shadcn/ui", description: "모던하고 접근성 높은 UI 컴포넌트" },
    { name: "LocalStorage", description: "브라우저 로컬 저장소를 활용한 데이터 저장" },
    { name: "Sonner", description: "부드러운 토스트 알림 시스템" }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Car className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl font-bold tracking-tight">
                내 테슬라 라이프 도우미
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              웹 기술을 활용한 테슬라 목적지 전송 시뮬레이터
            </p>
          </div>

          {/* Project Info */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Info className="h-5 w-5 mr-2" />
                프로젝트 소개
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                이 프로젝트는 <strong>Next.js 14</strong>와 <strong>TypeScript</strong>를 
                활용한 웹 개발 연습용 프로젝트입니다. 테슬라 차량 오너들이 웹에서 
                목적지를 입력하고 차량으로 전송하는 기능을 시뮬레이션합니다.
              </p>
              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-lg p-4">
                <p className="text-amber-800 dark:text-amber-200 text-sm">
                  ⚠️ <strong>중요:</strong> 이 앱은 실제 테슬라 API와 연동되지 않으며, 
                  모든 전송 기능은 시뮬레이션입니다. 연습 및 포트폴리오 목적으로 제작되었습니다.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>주요 기능</CardTitle>
              <CardDescription>
                이 앱에서 제공하는 핵심 기능들입니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg border">
                      <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-medium">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>기술 스택</CardTitle>
              <CardDescription>
                프로젝트에 사용된 기술들
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                {techStack.map((tech, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium text-sm">{tech.name}</p>
                      <p className="text-xs text-muted-foreground">{tech.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Developer Info */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>개발자 정보</CardTitle>
              <CardDescription>
                프로젝트 제작자
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  홍
                </div>
                <div>
                  <h3 className="font-semibold text-lg">홍은호</h3>
                  <p className="text-muted-foreground">웹 개발자</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span>연락처 정보</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Usage Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>사용 방법</CardTitle>
              <CardDescription>
                앱 사용법 안내
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-medium">목적지 입력</p>
                    <p className="text-sm text-muted-foreground">
                      홈페이지나 목적지 페이지에서 주소와 장소명을 입력합니다.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-medium">테슬라로 전송</p>
                    <p className="text-sm text-muted-foreground">
                      "테슬라로 전송" 버튼을 클릭하여 목적지를 전송합니다. (시뮬레이션)
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-medium">즐겨찾기 활용</p>
                    <p className="text-sm text-muted-foreground">
                      자주 가는 장소는 즐겨찾기에 저장하여 빠르게 재사용할 수 있습니다.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
