var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Heart, MapPin, Wind, Droplets, Thermometer, TrendingUp, AlertTriangle, Loader2 } from "lucide-react";
import { locations as staticLocations, getStatusColor, getStatusLabel, getStatusBg } from "../data/locations";
import { fetchAirQualityByCity, apiDataToLocation } from "../services/api";
import { useState, useEffect } from "react";

const FAVORITES_KEY = "air_quality_favorites";

// 从日期字符串提取星期缩写，用于折线图 x 轴
// 例如: "2026-03-08" → "Sat"
function getDayLabel(dateStr) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[new Date(dateStr).getDay()];
}

function getHealthAdvice(status) {
  switch (status) {
    case "good":
      return { general: "Enjoy your outdoor activities freely!", sensitive: "No restrictions. Great day for exercise outdoors.", icon: "✅" };
    case "moderate":
      return { general: "Unusually sensitive people should consider reducing prolonged outdoor exertion.", sensitive: "Consider reducing prolonged or heavy exertion.", icon: "🟡" };
    case "unhealthy":
      return { general: "Everyone may begin to experience health effects. Limit prolonged outdoor exertion.", sensitive: "Avoid prolonged outdoor exertion. Move activities indoors.", icon: "🟠" };
    case "hazardous":
      return { general: "Stay indoors. Avoid all outdoor physical activities immediately.", sensitive: "Remain indoors. Keep windows closed. Use air purifiers.", icon: "🔴" };
    default:
      return { general: "No data available.", sensitive: "No data available.", icon: "⚪" };
  }
}
__name(getHealthAdvice, "getHealthAdvice");

function LocationDetailPage() {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const decodedCityName = decodeURIComponent(cityName || "");

  useEffect(() => {
    // 检查是否已收藏
    const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    setIsFavorite(favorites.includes(decodedCityName));

    // 从静态列表获取经纬度
    const staticLoc = staticLocations.find(l => l.name === decodedCityName)
      || { id: decodedCityName, name: decodedCityName, lat: 0, lng: 0 };

    // 调用 /api/air/quality/by-city 获取实时数据
    fetchAirQualityByCity(decodedCityName)
      .then(apiData => setLocation(apiDataToLocation(staticLoc, apiData)))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [cityName]);

  // 切换收藏状态，持久化到 localStorage
  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    const updated = isFavorite
      ? favorites.filter(n => n !== decodedCityName)
      : [...favorites, decodedCityName];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    setIsFavorite(!isFavorite);
  };

  // 加载中
  if (loading) return <div className="max-w-4xl mx-auto flex items-center justify-center py-24">
    <div className="flex items-center gap-3 text-gray-500">
      <Loader2 className="w-6 h-6 animate-spin" />
      <span>Loading air quality data for {decodedCityName}...</span>
    </div>
  </div>;

  // 加载失败
  if (error || !location) return <div className="max-w-4xl mx-auto">
    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
      <h2 className="text-2xl font-semibold mb-2">Data unavailable</h2>
      <p className="text-gray-500 mb-4">{error || "Location not found"}</p>
      <button onClick={() => navigate("/")} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Back to Home</button>
    </div>
  </div>;

  const statusColor = getStatusColor(location.status);
  const statusBg = getStatusBg(location.status);
  const advice = getHealthAdvice(location.status);

  // forecast 数值数组 — 来自 forecast7d[].aqi
  const forecast = location.forecast;
  // forecast7d 完整数组 — 含日期，用于 x 轴标签
  const forecast7d = location.forecast7d || [];
  const maxForecast = Math.max(...forecast);
  const minForecast = Math.min(...forecast);
  const range = maxForecast - minForecast || 1;
  const W = 600;
  const H = 160;
  const PAD = 20;
  const points = forecast.map((v, i) => {
    const x = PAD + i / (forecast.length - 1) * (W - PAD * 2);
    const y = PAD + (maxForecast - v) / range * (H - PAD * 2);
    return { x, y, v };
  });
  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `M${points[0].x},${H} ` + points.map((p) => `L${p.x},${p.y}`).join(" ") + ` L${points[points.length - 1].x},${H} Z`;

  return <div className="max-w-5xl mx-auto space-y-6">
    {/* Header */}
    <div className="flex items-center justify-between">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium">
        <ArrowLeft className="w-5 h-5" />Back
      </button>
      <button
        onClick={toggleFavorite}
        className={`p-3 rounded-lg transition-colors ${isFavorite ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-400 hover:bg-gray-200"}`}
      >
        <Heart className={`w-6 h-6 ${isFavorite ? "fill-red-500" : ""}`} />
      </button>
    </div>

    {/* Hero Card — aqi, level, updateTime 均来自 API current 字段 */}
    <div className="rounded-2xl shadow-sm p-8 text-white" style={{ background: `linear-gradient(135deg, ${statusColor}cc, ${statusColor})` }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-6 h-6 opacity-80" />
            <h1 className="text-4xl font-bold">{location.name}</h1>
          </div>
          <p className="opacity-80 mb-4">Real-time Air Quality Data</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm font-semibold">
            <span>{advice.icon}</span>
            <span>{getStatusLabel(location.status)}</span>
          </div>
        </div>
        <div className="text-right">
          {/* data.current.aqi */}
          <div className="text-7xl font-black">{location.aqi.toFixed(1)}</div>
          <p className="opacity-80 text-sm mt-1">AQI Index</p>
          {/* data.current.updateTime */}
          {location.updateTime && <p className="opacity-60 text-xs mt-1">Updated: {location.updateTime}</p>}
        </div>
      </div>
      <div className="mt-6 p-4 bg-white/20 rounded-xl">
        <p className="text-sm">{location.description}</p>
      </div>
    </div>

    {/* Metrics — 全部来自后端真实数据，不再使用估算值 */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        {
          icon: <Wind className="w-5 h-5" style={{ color: statusColor }} />,
          label: "PM2.5",
          // 之前: (location.aqi * 0.4).toFixed(1) 估算值
          // 现在: data.current.pm25 真实值
          value: location.pm25 != null ? location.pm25.toFixed(1) : "—",
          unit: "μg/m³",
          bg: statusBg
        },
        {
          icon: <Droplets className="w-5 h-5 text-blue-500" />,
          label: "Humidity",
          // 之前: 写死 "65"
          // 现在: data.current.humidity 真实值
          value: location.humidity != null ? location.humidity : "—",
          unit: "%",
          bg: "#eff6ff"
        },
        {
          icon: <Thermometer className="w-5 h-5 text-orange-500" />,
          label: "Temperature",
          // 之前: 无此字段
          // 现在: data.current.temperature 真实值
          value: location.temperature != null ? location.temperature : "—",
          unit: "°C",
          bg: "#fff7ed"
        },
        {
          icon: <TrendingUp className="w-5 h-5 text-purple-500" />,
          label: "7d Trend",
          value: forecast.length >= 2
            ? (forecast[forecast.length - 1] > forecast[0] ? "+" : "") + (forecast[forecast.length - 1] - forecast[0]).toFixed(0)
            : "—",
          unit: "AQI change",
          bg: "#faf5ff"
        }
      ].map((m, i) => <div key={i} className="bg-white rounded-2xl shadow-sm p-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: m.bg }}>{m.icon}</div>
          <p className="text-xs text-gray-500 mb-1">{m.label}</p>
          <span className="text-2xl font-black">{m.value}</span>
          <span className="text-xs text-gray-400 ml-1">{m.unit}</span>
        </div>)}
    </div>

    {/* 7-Day Forecast Trend — 数据来自 forecast7d[].aqi，x 轴日期来自 forecast7d[].date */}
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold">7-Day AQI Forecast</h3>
        <span className="text-sm text-gray-400">Predicted air quality index</span>
      </div>
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H + 40}`} className="w-full" style={{ minWidth: 320 }}>
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={statusColor} stopOpacity="0.25" />
              <stop offset="100%" stopColor={statusColor} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => <line
            key={i}
            x1={PAD}
            y1={PAD + t * (H - PAD * 2)}
            x2={W - PAD}
            y2={PAD + t * (H - PAD * 2)}
            stroke="#f0f0f0"
            strokeWidth="1"
          />)}
          <path d={areaPath} fill="url(#areaGrad)" />
          <polyline points={polyline} fill="none" stroke={statusColor} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          {points.map((p, i) => <g key={i}>
              <circle cx={p.x} cy={p.y} r="5" fill="white" stroke={statusColor} strokeWidth="2.5" />
              <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="11" fill="#374151" fontWeight="600">{p.v.toFixed(0)}</text>
              {/* x 轴标签：从 forecast7d[i].date 提取星期，如 "2026-03-08" → "Sat" */}
              <text x={p.x} y={H + 30} textAnchor="middle" fontSize="12" fill="#9ca3af">
                {forecast7d[i] ? getDayLabel(forecast7d[i].date) : ""}
              </text>
            </g>)}
        </svg>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
        <span>Min: <b className="text-gray-600">{minForecast.toFixed(0)}</b></span>
        <div className="flex-1 mx-4 h-1.5 rounded-full overflow-hidden" style={{ background: "#f3f4f6" }}>
          <div className="h-full rounded-full" style={{ background: `linear-gradient(to right, #4ade80, #facc15, #fb923c, #ef4444)` }} />
        </div>
        <span>Max: <b className="text-gray-600">{maxForecast.toFixed(0)}</b></span>
      </div>
    </div>

    {/* Health Recommendations */}
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-xl font-bold mb-4">Health Recommendations</h3>
      <div className="space-y-3">
        <div className="flex items-start gap-4 p-4 rounded-xl" style={{ background: statusBg }}>
          <div className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: statusColor }} />
          <div>
            <h4 className="font-semibold mb-1">General Public</h4>
            <p className="text-sm text-gray-600">{advice.general}</p>
          </div>
        </div>
        <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-xl">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold mb-1">Sensitive Groups</h4>
            <p className="text-sm text-gray-600">{advice.sensitive}</p>
          </div>
        </div>
        {location.status === "hazardous" && <div className="flex items-start gap-4 p-4 bg-red-50 border border-red-200 rounded-xl">
            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-red-700 mb-1">Emergency Advisory</h4>
              <p className="text-sm text-red-600">This area has reached hazardous air quality levels. N95 masks required if outdoors. Contact local health authorities if experiencing respiratory symptoms.</p>
            </div>
          </div>}
      </div>
    </div>
  </div>;
}
__name(LocationDetailPage, "LocationDetailPage");
export {
  LocationDetailPage
};
