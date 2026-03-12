var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Heart, MapPin, Wind, Droplets, Eye, TrendingUp, AlertTriangle } from "lucide-react";
import { locations, getStatusColor, getStatusLabel, getStatusBg } from "../data/locations";
import { useState } from "react";
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function getHealthAdvice(status) {
  switch (status) {
    case "good":
      return { general: "Enjoy your outdoor activities freely!", sensitive: "No restrictions. Great day for exercise outdoors.", icon: "\u2705" };
    case "moderate":
      return { general: "Unusually sensitive people should consider reducing prolonged outdoor exertion.", sensitive: "Consider reducing prolonged or heavy exertion.", icon: "\u{1F7E1}" };
    case "unhealthy":
      return { general: "Everyone may begin to experience health effects. Limit prolonged outdoor exertion.", sensitive: "Avoid prolonged outdoor exertion. Move activities indoors.", icon: "\u{1F7E0}" };
    case "hazardous":
      return { general: "Stay indoors. Avoid all outdoor physical activities immediately.", sensitive: "Remain indoors. Keep windows closed. Use air purifiers.", icon: "\u{1F534}" };
    default:
      return { general: "No data available.", sensitive: "No data available.", icon: "\u26AA" };
  }
}
__name(getHealthAdvice, "getHealthAdvice");
function LocationDetailPage() {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const location = locations.find(
    (loc) => loc.name === decodeURIComponent(cityName || "")
  );
  if (!location) {
    return <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <h2 className="text-2xl font-semibold mb-4">Location not found</h2>
          <button onClick={() => navigate("/")} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Back to Home</button>
        </div>
      </div>;
  }
  const statusColor = getStatusColor(location.status);
  const statusBg = getStatusBg(location.status);
  const advice = getHealthAdvice(location.status);
  const forecast = location.forecast;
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
      {
    /* Header */
  }
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium">
          <ArrowLeft className="w-5 h-5" />Back
        </button>
        <button
    onClick={() => setIsFavorite(!isFavorite)}
    className={`p-3 rounded-lg transition-colors ${isFavorite ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-400 hover:bg-gray-200"}`}
  >
          <Heart className={`w-6 h-6 ${isFavorite ? "fill-red-500" : ""}`} />
        </button>
      </div>

      {
    /* Hero Card */
  }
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
            <div className="text-7xl font-black">{location.aqi.toFixed(1)}</div>
            <p className="opacity-80 text-sm mt-1">AQI Index</p>
          </div>
        </div>
        <div className="mt-6 p-4 bg-white/20 rounded-xl">
          <p className="text-sm">{location.description}</p>
        </div>
      </div>

      {
    /* Metrics */
  }
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
    { icon: <Wind className="w-5 h-5" style={{ color: statusColor }} />, label: "PM2.5", value: (location.aqi * 0.4).toFixed(1), unit: "\u03BCg/m\xB3", bg: statusBg },
    { icon: <Droplets className="w-5 h-5 text-blue-500" />, label: "Humidity", value: "65", unit: "%", bg: "#eff6ff" },
    { icon: <Eye className="w-5 h-5 text-purple-500" />, label: "Visibility", value: "8.5", unit: "km", bg: "#faf5ff" },
    { icon: <TrendingUp className="w-5 h-5 text-orange-500" />, label: "Trend", value: forecast[6] > forecast[0] ? "+" + (forecast[6] - forecast[0]).toFixed(0) : (forecast[6] - forecast[0]).toFixed(0), unit: "vs Mon", bg: "#fff7ed" }
  ].map((m, i) => <div key={i} className="bg-white rounded-2xl shadow-sm p-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: m.bg }}>{m.icon}</div>
            <p className="text-xs text-gray-500 mb-1">{m.label}</p>
            <span className="text-2xl font-black">{m.value}</span>
            <span className="text-xs text-gray-400 ml-1">{m.unit}</span>
          </div>)}
      </div>

      {
    /* 7-Day Forecast Trend */
  }
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">7-Day AQI Forecast</h3>
          <span className="text-sm text-gray-400">Predicted air quality index</span>
        </div>
        {
    /* SVG Line Chart */
  }
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${W} ${H + 40}`} className="w-full" style={{ minWidth: 320 }}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={statusColor} stopOpacity="0.25" />
                <stop offset="100%" stopColor={statusColor} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {
    /* Grid lines */
  }
            {[0, 0.25, 0.5, 0.75, 1].map((t, i) => <line
    key={i}
    x1={PAD}
    y1={PAD + t * (H - PAD * 2)}
    x2={W - PAD}
    y2={PAD + t * (H - PAD * 2)}
    stroke="#f0f0f0"
    strokeWidth="1"
  />)}
            {
    /* Area fill */
  }
            <path d={areaPath} fill="url(#areaGrad)" />
            {
    /* Line */
  }
            <polyline points={polyline} fill="none" stroke={statusColor} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            {
    /* Dots + values */
  }
            {points.map((p, i) => <g key={i}>
                <circle cx={p.x} cy={p.y} r="5" fill="white" stroke={statusColor} strokeWidth="2.5" />
                <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="11" fill="#374151" fontWeight="600">{p.v.toFixed(0)}</text>
                <text x={p.x} y={H + 30} textAnchor="middle" fontSize="12" fill="#9ca3af">{DAYS[i]}</text>
              </g>)}
          </svg>
        </div>
        {
    /* Min/Max bar */
  }
        <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
          <span>Min: <b className="text-gray-600">{minForecast.toFixed(0)}</b></span>
          <div className="flex-1 mx-4 h-1.5 rounded-full overflow-hidden" style={{ background: "#f3f4f6" }}>
            <div className="h-full rounded-full" style={{ background: `linear-gradient(to right, #4ade80, #facc15, #fb923c, #ef4444)` }} />
          </div>
          <span>Max: <b className="text-gray-600">{maxForecast.toFixed(0)}</b></span>
        </div>
      </div>

      {
    /* Health Recommendations */
  }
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
