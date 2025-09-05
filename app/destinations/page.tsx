"use client";

import { useState, useEffect } from "react";
import { MapPin, Send, Trash2, RotateCcw, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Navigation } from "@/components/navigation";
import { StorageService, Destination } from "@/lib/storage";

export default function DestinationsPage() {
  const [destination, setDestination] = useState("");
  const [placeName, setPlaceName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [recentDestinations, setRecentDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    // Load recent destinations on component mount
    setRecentDestinations(StorageService.getRecentDestinations());
  }, []);

  const handleSend = async (e: React.FormEvent) => {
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
        // Refresh recent destinations
        setRecentDestinations(StorageService.getRecentDestinations());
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

  const handleResend = async (dest: Destination) => {
    setIsLoading(true);
    try {
      // Move to top of recent destinations
      StorageService.addRecentDestination({
        address: dest.address,
        name: dest.name,
      });

      // Mock send to Tesla
      const result = await StorageService.sendToTesla(dest.address);
      
      if (result.success) {
        toast.success(result.message);
        // Refresh recent destinations
        setRecentDestinations(StorageService.getRecentDestinations());
      } else {
        toast.error("전송에 실패했습니다. 다시 시도해주세요.");
      }
    } catch (error) {
      console.error("Error resending destination:", error);
      toast.error("전송 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    StorageService.removeRecentDestination(id);
    setRecentDestinations(StorageService.getRecentDestinations());
    toast.success("목적지가 삭제되었습니다.");
  };

  const formatDateTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString("ko-KR", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">목적지 관리</h1>
            <p className="text-muted-foreground">
              목적지를 입력하고 테슬라로 전송하거나 최근 목적지를 재사용하세요
            </p>
          </div>

          {/* Input Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                새 목적지 추가
              </CardTitle>
              <CardDescription>
                주소를 입력하고 테슬라로 전송하세요
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSend} className="space-y-4">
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

          {/* Recent Destinations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                최근 목적지
              </CardTitle>
              <CardDescription>
                최근에 전송한 목적지 목록 (최대 3개까지 저장)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recentDestinations.length === 0 ? (
                <div className="text-center py-8">
                  <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    아직 전송한 목적지가 없습니다.
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    위의 폼을 사용하여 첫 번째 목적지를 추가해보세요.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentDestinations.map((dest) => (
                    <div
                      key={dest.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <div className="min-w-0">
                            {dest.name && (
                              <p className="font-medium text-sm truncate">
                                {dest.name}
                              </p>
                            )}
                            <p className="text-sm text-muted-foreground truncate">
                              {dest.address}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatDateTime(dest.timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleResend(dest)}
                          disabled={isLoading}
                        >
                          <RotateCcw className="h-4 w-4 mr-1" />
                          재전송
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(dest.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
