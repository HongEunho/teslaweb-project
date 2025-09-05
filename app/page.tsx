"use client";

import { useState } from "react";
import { Car, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Navigation } from "@/components/navigation";
import { StorageService } from "@/lib/storage";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [placeName, setPlaceName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleQuickSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) {
      toast.error("목적지를 입력해주세요.");
      return;
    }

    setIsLoading(true);
    try {
      // Add to recent destinations
      StorageService.addRecentDestination({
        address: destination.trim(),
        name: placeName.trim() || undefined,
      });

      // Mock send to Tesla
      const result = await StorageService.sendToTesla(destination.trim());
      
      if (result.success) {
        toast.success(result.message);
        setDestination("");
        setPlaceName("");
      } else {
        toast.error("전송에 실패했습니다. 다시 시도해주세요.");
      }
    } catch (error) {
      console.error("Error sending destination:", error);
      toast.error("전송 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Car className="h-12 w-12 text-primary mr-4" />
            <h1 className="text-4xl font-bold tracking-tight">
              내 테슬라 라이프 도우미
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            테슬라 차량으로 목적지를 간편하게 전송하세요. 
            웹에서 입력하고 바로 차량 내비게이션으로 보내드립니다.
          </p>
        </div>

        {/* Quick Send Form */}
        <div className="max-w-md mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                빠른 목적지 전송
              </CardTitle>
              <CardDescription>
                목적지를 입력하고 바로 테슬라로 전송하세요
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleQuickSend} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="destination">목적지 주소 *</Label>
                  <Input
                    id="destination"
                    type="text"
                    placeholder="예: 서울시 강남구 테헤란로 123"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="placeName">장소명 (선택)</Label>
                  <Input
                    id="placeName"
                    type="text"
                    placeholder="예: 카페, 회사, 집"
                    value={placeName}
                    onChange={(e) => setPlaceName(e.target.value)}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>전송 중...</>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      테슬라로 전송
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">간편한 입력</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                웹에서 목적지를 입력하고 한 번의 클릭으로 차량으로 전송
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">최근 목적지</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                최근에 전송한 목적지를 저장하고 재사용 가능
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">즐겨찾기</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                자주 가는 장소를 즐겨찾기에 저장하여 빠른 접근
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            ⚠️ 이 앱은 연습용 프로젝트입니다. 실제 테슬라 차량과 연동되지 않으며, 
            전송 기능은 시뮬레이션입니다.
          </p>
        </div>
      </main>
    </div>
  );
}