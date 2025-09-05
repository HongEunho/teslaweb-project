export interface Destination {
  id: string;
  address: string;
  name?: string;
  timestamp: number;
}

export interface Favorite {
  id: string;
  address: string;
  name: string;
  timestamp: number;
}

const RECENT_DESTINATIONS_KEY = "tesla-helper-recent-destinations";
const FAVORITES_KEY = "tesla-helper-favorites";
const MAX_RECENT_DESTINATIONS = 3;

export class StorageService {
  // Recent Destinations
  static getRecentDestinations(): Destination[] {
    if (typeof window === "undefined") return [];
    
    try {
      const stored = localStorage.getItem(RECENT_DESTINATIONS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Error reading recent destinations:", error);
      return [];
    }
  }

  static addRecentDestination(destination: Omit<Destination, "id" | "timestamp">): void {
    if (typeof window === "undefined") return;

    try {
      const recent = this.getRecentDestinations();
      
      // Check if destination already exists
      const existingIndex = recent.findIndex(d => d.address === destination.address);
      if (existingIndex !== -1) {
        // Remove existing and add to top
        recent.splice(existingIndex, 1);
      }

      // Add new destination to the beginning
      const newDestination: Destination = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        ...destination,
      };
      
      recent.unshift(newDestination);
      
      // Keep only the most recent destinations
      const trimmed = recent.slice(0, MAX_RECENT_DESTINATIONS);
      
      localStorage.setItem(RECENT_DESTINATIONS_KEY, JSON.stringify(trimmed));
    } catch (error) {
      console.error("Error adding recent destination:", error);
    }
  }

  static removeRecentDestination(id: string): void {
    if (typeof window === "undefined") return;

    try {
      const recent = this.getRecentDestinations();
      const filtered = recent.filter(d => d.id !== id);
      localStorage.setItem(RECENT_DESTINATIONS_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error("Error removing recent destination:", error);
    }
  }

  // Favorites
  static getFavorites(): Favorite[] {
    if (typeof window === "undefined") return [];
    
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Error reading favorites:", error);
      return [];
    }
  }

  static addFavorite(favorite: Omit<Favorite, "id" | "timestamp">): void {
    if (typeof window === "undefined") return;

    try {
      const favorites = this.getFavorites();
      
      // Check if favorite already exists
      const exists = favorites.some(f => f.address === favorite.address);
      if (exists) {
        throw new Error("이미 즐겨찾기에 추가된 주소입니다.");
      }

      const newFavorite: Favorite = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        ...favorite,
      };
      
      favorites.unshift(newFavorite);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error("Error adding favorite:", error);
      throw error;
    }
  }

  static removeFavorite(id: string): void {
    if (typeof window === "undefined") return;

    try {
      const favorites = this.getFavorites();
      const filtered = favorites.filter(f => f.id !== id);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error("Error removing favorite:", error);
    }
  }

  // Mock Tesla API call
  static async sendToTesla(destination: string): Promise<{ success: boolean; message: string }> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock success response
    return {
      success: true,
      message: `"${destination}" 목적지가 테슬라 앱으로 전송되었습니다!`,
    };
  }
}
