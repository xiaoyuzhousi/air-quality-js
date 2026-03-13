var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { useState } from "react";
import { Search as SearchIcon, Loader2 } from "lucide-react";
import { useNavigate } from "react-router";
import { getStatusColor } from "../data/locations";
import { fetchAirQualityByCity, apiDataToLocation } from "../services/api";
import { locations as staticLocations } from "../data/locations";

function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // 调用 /api/air/quality/by-city?city=xxx
  // 用户输入城市名 → 按 Enter 或点 Search → 返回该城市实时数据
  const handleSearch = async () => {
    const city = searchQuery.trim();
    if (!city) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const apiData = await fetchAirQualityByCity(city);
      // 从静态列表找经纬度（用于跳转详情页）
      const staticLoc = staticLocations.find(
        l => l.name.toLowerCase() === apiData.city.toLowerCase()
      ) || { id: city, name: apiData.city, lat: 0, lng: 0 };
      setResult(apiDataToLocation(staticLoc, apiData));
    } catch {
      setError(`City "${city}" not found. Please check the spelling or try another city name.`);
    } finally {
      setLoading(false);
    }
  };

  return <div className="max-w-4xl mx-auto space-y-6">
    <h1 className="text-3xl font-bold">Search Locations</h1>

    {/* Search Input + Button */}
    <div className="flex gap-3">
      <div className="relative flex-1">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Enter a city name (e.g. Kuala Lumpur, Beijing, Singapore...)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button
        onClick={handleSearch}
        disabled={loading || !searchQuery.trim()}
        className="px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors font-medium flex items-center gap-2"
      >
        {loading
          ? <Loader2 className="w-5 h-5 animate-spin" />
          : <SearchIcon className="w-5 h-5" />}
        Search
      </button>
    </div>

    {/* Error Message */}
    {error && <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
      {error}
    </div>}

    {/* Search Result — 来自后端 /api/air/quality/by-city 响应 */}
    {result && <div
      onClick={() => navigate(`/location/${encodeURIComponent(result.name)}`)}
      className="bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">{result.name}</h3>
          <div className="flex items-center gap-6 mb-3">
            <div>
              <div className="text-3xl font-bold">{result.aqi}</div>
              <p className="text-sm text-gray-500">AQI Index</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getStatusColor(result.status) }} />
              <span className="text-sm font-medium capitalize">{result.status}</span>
            </div>
            {result.pm25 != null && <div>
              <div className="text-lg font-semibold">{result.pm25.toFixed(1)}</div>
              <p className="text-sm text-gray-500">PM2.5 μg/m³</p>
            </div>}
            {result.humidity != null && <div>
              <div className="text-lg font-semibold">{result.humidity}%</div>
              <p className="text-sm text-gray-500">Humidity</p>
            </div>}
          </div>
          <p className="text-gray-600">{result.description}</p>
          {result.updateTime && <p className="mt-2 text-xs text-gray-400">Last updated: {result.updateTime}</p>}
        </div>
        <div className="ml-4 text-blue-500 font-medium text-sm">View Details →</div>
      </div>
    </div>}

    {/* Empty State */}
    {!loading && !result && !error && <div className="text-center py-12 text-gray-400">
      <SearchIcon className="w-12 h-12 mx-auto mb-4 opacity-30" />
      <p className="font-medium">Search any city worldwide</p>
      <p className="text-sm mt-1">Data powered by WAQI via your backend API</p>
    </div>}
  </div>;
}
__name(SearchPage, "SearchPage");
export {
  SearchPage
};
