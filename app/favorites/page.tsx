"use client";

import { useState, useEffect } from "react";
import { Heart, MapPin, Send, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Navigation } from "@/components/navigation";
import { StorageService, Favorite } from "@/lib/storage";

export default function FavoritesPage() {
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    // Load favorites on component mount
    setFavorites(StorageService.getFavorites());
  }, []);

  const handleAddFavorite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !name.trim()) {
      toast.error("주소와 장소명을 모두 입력해주세요.");
      return;
    }

    try {
      StorageService.addFavorite({
        address: address.trim(),
        name: name.trim(),
      });

      toast.success("즐겨찾기에 추가되었습니다!");
      setAddress("");
      setName("");
      // Refresh favorites
      setFavorites(StorageService.getFavorites());
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("즐겨찾기 추가 중 오류가 발생했습니다.");
      }
    }
  };

  const handleSendFavorite = async (favorite: Favorite) => {
    setIsLoading(true);
    try {
      // Add to recent destinations
      StorageService.addRecentDestination({
        address: favorite.address,
        name: favorite.name,
      });

      // Mock send to Tesla
      const result = await StorageService.sendToTesla(favorite.address);
      
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error("전송에 실패했습니다. 다시 시도해주세요.");
      }
    } catch (error) {
      console.error("Error sending favorite:", error);
      toast.error("전송 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteFavorite = (id: string) => {
    StorageService.removeFavorite(id);
    setFavorites(StorageService.getFavorites());
    toast.success("즐겨찾기에서 삭제되었습니다.");
  };

  const formatDateTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("ko-KR", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">즐겨찾기</h1>
            <p className="text-muted-foreground">
              자주 가는 장소를 즐겨찾기에 추가하여 빠르게 접근하세요
            </p>
          </div>

          {/* Add Favorite Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                즐겨찾기 추가
              </CardTitle>
              <CardDescription>
                자주 가는 장소를 즐겨찾기에 저장하세요
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddFavorite} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">장소명 *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="예: 집, 회사, 자주 가는 카페"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">주소 *</Label>
                  <Input
                    id="address"
                    type="text"
                    placeholder="예: 서울시 강남구 테헤란로 123"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Heart className="h-4 w-4 mr-2" />
                  즐겨찾기에 추가
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Favorites List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="h-5 w-5 mr-2" />
                내 즐겨찾기
              </CardTitle>
              <CardDescription>
                저장된 즐겨찾기 목록
              </CardDescription>
            </CardHeader>
            <CardContent>
              {favorites.length === 0 ? (
                <div className="text-center py-8">
                  <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    아직 즐겨찾기가 없습니다.
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    위의 폼을 사용하여 자주 가는 장소를 추가해보세요.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {favorites.map((favorite) => (
                    <div
                      key={favorite.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <Heart className="h-4 w-4 text-red-500 flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="font-medium text-sm truncate">
                              {favorite.name}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">
                              {favorite.address}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              추가일: {formatDateTime(favorite.timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => handleSendFavorite(favorite)}
                          disabled={isLoading}
                        >
                          <Send className="h-4 w-4 mr-1" />
                          전송
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteFavorite(favorite.id)}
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

          {/* Pro Features Preview */}
          <Card className="mt-8 border-dashed">
            <CardHeader>
              <CardTitle className="text-lg text-muted-foreground">
                🔒 Pro 기능 (구현 예정)
              </CardTitle>
              <CardDescription>
                향후 추가될 기능들입니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• 즐겨찾기 무제한 저장</p>
                <p>• 즐겨찾기 카테고리 분류</p>
                <p>• 즐겨찾기 검색 기능</p>
                <p>• 즐겨찾기 내보내기/가져오기</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
