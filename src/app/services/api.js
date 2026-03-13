import { levelToStatus, getStatusDescription } from "../data/locations";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

// 接口一：按经纬度查询（用于「Get My Location」定位功能）
// GET /api/air/quality?latitude=xx&longitude=xx
export async function fetchAirQualityByCoords(latitude, longitude) {
  const res = await fetch(
    `${BASE_URL}/api/air/quality?latitude=${latitude}&longitude=${longitude}`
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (json.code !== 200) throw new Error(json.msg || "API error");
  return json.data;
}

// 接口二：按城市名查询（用于搜索、详情页、对比页、收藏页）
// GET /api/air/quality/by-city?city=xxx
export async function fetchAirQualityByCity(city) {
  const res = await fetch(
    `${BASE_URL}/api/air/quality/by-city?city=${encodeURIComponent(city)}`
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (json.code !== 200) throw new Error(json.msg || "API error");
  return json.data;
}

// 将后端响应数据 + 静态城市信息 → 组件可用的 location 对象
// 后端响应格式:
// {
//   city: "Kuala Lumpur",
//   current: { aqi, level, pm25, pm10, humidity, temperature, updateTime },
//   forecast7d: [{ date, aqi, level }, ...]
// }
export function apiDataToLocation(staticLoc, apiData) {
  const status = levelToStatus(apiData.current.level);
  return {
    ...staticLoc,
    name: apiData.city || staticLoc.name,
    // 实时数据
    aqi: apiData.current.aqi,
    status,
    pm25: apiData.current.pm25,
    pm10: apiData.current.pm10,
    humidity: apiData.current.humidity,
    temperature: apiData.current.temperature,
    updateTime: apiData.current.updateTime,
    // 生成描述文字
    description: getStatusDescription(status),
    // 7天预报：提取 aqi 数值数组（供折线图使用）
    forecast: apiData.forecast7d.map(d => d.aqi),
    // 完整预报数据（含日期，供详情页 x 轴使用）
    forecast7d: apiData.forecast7d,
  };
}
