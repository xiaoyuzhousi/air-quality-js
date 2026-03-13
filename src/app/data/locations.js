var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// 静态城市注册表 — 只保留 id/name/lat/lng
// AQI、status、forecast 等动态数据均从后端 API 获取
const locations = [
  { id: "1",  name: "Kuala Lumpur",  lat: 3.139,   lng: 101.687  },
  { id: "2",  name: "Subang Jaya",   lat: 3.0833,  lng: 101.5833 },
  { id: "3",  name: "Shah Alam",     lat: 3.0733,  lng: 101.5185 },
  { id: "4",  name: "Penang",        lat: 5.414,   lng: 100.329  },
  { id: "5",  name: "Johor Bahru",   lat: 1.492,   lng: 103.742  },
  { id: "6",  name: "Ipoh",          lat: 4.597,   lng: 101.09   },
  { id: "7",  name: "Kota Kinabalu", lat: 5.979,   lng: 116.075  },
  { id: "8",  name: "Kuching",       lat: 1.553,   lng: 110.359  },
  { id: "9",  name: "Melaka",        lat: 2.189,   lng: 102.251  },
  { id: "10", name: "Putrajaya",     lat: 2.926,   lng: 101.696  },
  { id: "11", name: "Petaling Jaya", lat: 3.1073,  lng: 101.6067 },
  { id: "12", name: "Klang",         lat: 3.044,   lng: 101.4456 },
  { id: "13", name: "Kota Bharu",    lat: 6.1248,  lng: 102.2389 },
  { id: "14", name: "Kuantan",       lat: 3.8077,  lng: 103.326  },
  { id: "15", name: "Alor Setar",    lat: 6.1248,  lng: 100.3678 },
  { id: "16", name: "Seremban",      lat: 2.7297,  lng: 101.9381 },
];

// 将后端返回的 level 字符串转换为内部 status key
// 后端返回: "Good" / "Moderate" / "Unhealthy for Sensitive Groups" / "Unhealthy" / "Hazardous"
// 内部使用: "good" / "moderate" / "unhealthy" / "hazardous"
function levelToStatus(level) {
  if (!level) return "moderate";
  const l = level.toLowerCase();
  if (l === "good") return "good";
  if (l === "moderate") return "moderate";
  if (l.includes("sensitive") || l === "unhealthy for sensitive groups") return "unhealthy";
  if (l === "unhealthy") return "unhealthy";
  if (l === "very unhealthy" || l === "hazardous") return "hazardous";
  return "moderate";
}
__name(levelToStatus, "levelToStatus");

// 根据 status 生成页面展示用的描述文字
function getStatusDescription(status) {
  switch (status) {
    case "good":
      return "Air quality is excellent. Perfect day for outdoor activities!";
    case "moderate":
      return "Air quality is moderate. Sensitive groups should limit prolonged outdoor exertion.";
    case "unhealthy":
      return "Air quality is unhealthy. Consider staying indoors and wearing a mask.";
    case "hazardous":
      return "Air quality is hazardous. Stay indoors and avoid all outdoor activities!";
    default:
      return "Air quality data unavailable.";
  }
}
__name(getStatusDescription, "getStatusDescription");

function getStatusColor(status) {
  switch (status) {
    case "good":      return "#4ade80";
    case "moderate":  return "#facc15";
    case "unhealthy": return "#fb923c";
    case "hazardous": return "#ef4444";
    default:          return "#9ca3af";
  }
}
__name(getStatusColor, "getStatusColor");

function getStatusLabel(status) {
  switch (status) {
    case "good":      return "Good";
    case "moderate":  return "Moderate";
    case "unhealthy": return "Unhealthy";
    case "hazardous": return "Hazardous";
    default:          return "Unknown";
  }
}
__name(getStatusLabel, "getStatusLabel");

function getStatusBg(status) {
  switch (status) {
    case "good":      return "#f0fdf4";
    case "moderate":  return "#fefce8";
    case "unhealthy": return "#fff7ed";
    case "hazardous": return "#fef2f2";
    default:          return "#f9fafb";
  }
}
__name(getStatusBg, "getStatusBg");

export {
  locations,
  levelToStatus,
  getStatusDescription,
  getStatusColor,
  getStatusLabel,
  getStatusBg,
};
