import { useState } from "react";
import { Heart, Trash2 } from "lucide-react";
import { useNavigate } from "react-router";
import { locations, getStatusColor } from "../data/locations";

export function FavoritesPage() {
  const navigate = useNavigate();
  // Mock favorites - in real app, this would come from state management
  const [favorites, setFavorites] = useState([
    locations[1], // Penang
    locations[4], // Kota Kinabalu
  ]);

  const removeFavorite = (locationId: string) => {
    setFavorites(favorites.filter((loc) => loc.id !== locationId));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Heart className="w-8 h-8 text-red-500 fill-red-500" />
        <h1 className="text-3xl font-bold">My Favorite Locations</h1>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {favorites.map((location) => (
            <div
              key={location.id}
              className="bg-white rounded-xl shadow-sm p-6 relative group"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFavorite(location.id);
                }}
                className="absolute top-4 right-4 p-2 rounded-lg bg-red-50 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100"
              >
                <Trash2 className="w-5 h-5" />
              </button>

              <div
                onClick={() => navigate(`/location/${encodeURIComponent(location.name)}`)}
                className="cursor-pointer"
              >
                <h3 className="text-2xl font-semibold mb-2">{location.name}</h3>
                <p className="text-gray-500 mb-4">Air Quality</p>
                <div className="text-4xl font-bold mb-4">{location.aqi}</div>
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getStatusColor(location.status) }}
                  ></div>
                  <span className="font-medium capitalize">{location.status}</span>
                </div>
                <p className="text-gray-600">{location.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
          <p className="text-gray-500 mb-6">
            Start adding locations to your favorites to see them here
          </p>
          <button
            onClick={() => navigate("/search")}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Search Locations
          </button>
        </div>
      )}
    </div>
  );
}
