var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { useState, useEffect } from "react";
import { Heart, Trash2, Loader2 } from "lucide-react";
import { useNavigate } from "react-router";
import { locations as staticLocations, getStatusColor } from "../data/locations";
import { fetchAirQualityByCity, apiDataToLocation } from "../services/api";

// 与 LocationDetailPage 共用同一个 key，保持收藏数据同步
const FAVORITES_KEY = "air_quality_favorites";

function FavoritesPage() {
  const navigate = useNavigate();
  const [favoriteNames, setFavoriteNames] = useState([]);
  const [favoriteData, setFavoriteData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 从 localStorage 读取收藏的城市名列表
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    // 如果没有收藏，默认展示 Subang Jaya 和 Kota Kinabalu 作为示例
    const names = stored.length > 0 ? stored : [staticLocations[1].name, staticLocations[6].name];
    setFavoriteNames(names);

    // 批量请求所有收藏城市的实时数据
    Promise.allSettled(
      names.map(name => fetchAirQualityByCity(name))
    ).then(results => {
      const data = names.map((name, i) => {
        const r = results[i];
        const staticLoc = staticLocations.find(l => l.name === name)
          || { id: name, name, lat: 0, lng: 0 };
        if (r.status === "fulfilled") return apiDataToLocation(staticLoc, r.value);
        return { ...staticLoc, aqi: 0, status: "moderate", description: "Data unavailable", forecast: [], forecast7d: [] };
      });
      setFavoriteData(data);
    }).finally(() => setLoading(false));
  }, []);

  const removeFavorite = /* @__PURE__ */ __name((cityName) => {
    const updated = favoriteNames.filter(n => n !== cityName);
    setFavoriteNames(updated);
    setFavoriteData(prev => prev.filter(l => l.name !== cityName));
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  }, "removeFavorite");

  return <div className="max-w-4xl mx-auto space-y-6">
    <div className="flex items-center gap-3">
      <Heart className="w-8 h-8 text-red-500 fill-red-500" />
      <h1 className="text-3xl font-bold">My Favorite Locations</h1>
    </div>

    {loading ? (
      // 加载中骨架
      <div className="flex items-center justify-center py-16 gap-2 text-gray-500">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span>Loading favorites...</span>
      </div>
    ) : favoriteData.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {favoriteData.map((location) => <div
          key={location.name}
          className="bg-white rounded-xl shadow-sm p-6 relative group"
        >
          {/* 删除收藏按钮 */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              removeFavorite(location.name);
            }}
            className="absolute top-4 right-4 p-2 rounded-lg bg-red-50 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100"
          >
            <Trash2 className="w-5 h-5" />
          </button>

          {/* 点击卡片跳转到详情页 */}
          <div
            onClick={() => navigate(`/location/${encodeURIComponent(location.name)}`)}
            className="cursor-pointer"
          >
            <h3 className="text-2xl font-semibold mb-2">{location.name}</h3>
            <p className="text-gray-500 mb-4">Air Quality</p>
            {/* data.current.aqi */}
            <div className="text-4xl font-bold mb-4">{location.aqi}</div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: getStatusColor(location.status) }}
              />
              <span className="font-medium capitalize">{location.status}</span>
            </div>
            <p className="text-gray-600">{location.description}</p>
            {location.updateTime && <p className="mt-2 text-xs text-gray-400">Updated: {location.updateTime}</p>}
          </div>
        </div>)}
      </div>
    ) : (
      <div className="bg-white rounded-xl shadow-sm p-12 text-center">
        <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
        <p className="text-gray-500 mb-6">
          Go to a city detail page and tap the ❤️ heart icon to add it to your favorites.
        </p>
        <button
          onClick={() => navigate("/search")}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Search Locations
        </button>
      </div>
    )}
  </div>;
}
__name(FavoritesPage, "FavoritesPage");
export {
  FavoritesPage
};
