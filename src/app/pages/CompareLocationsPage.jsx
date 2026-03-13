var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { useState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { locations as staticLocations, getStatusColor } from "../data/locations";
import { fetchAirQualityByCity, apiDataToLocation } from "../services/api";

// 当用户从下拉框选择城市时，调用 /api/air/quality/by-city 获取实时数据
async function loadCityData(cityName, setter, setLoading) {
  setLoading(true);
  try {
    const staticLoc = staticLocations.find(l => l.name === cityName)
      || { id: cityName, name: cityName, lat: 0, lng: 0 };
    const apiData = await fetchAirQualityByCity(cityName);
    setter(apiDataToLocation(staticLoc, apiData));
  } catch {
    setter(null);
  } finally {
    setLoading(false);
  }
}

function CompareLocationsPage() {
  const [city1Name, setCity1Name] = useState(staticLocations[0].name);
  const [city2Name, setCity2Name] = useState(staticLocations[1].name);
  const [location1, setLocation1] = useState(null);
  const [location2, setLocation2] = useState(null);
  const [loading1, setLoading1] = useState(true);
  const [loading2, setLoading2] = useState(true);

  // 下拉框选择改变 → 重新请求对应城市数据
  useEffect(() => { loadCityData(city1Name, setLocation1, setLoading1); }, [city1Name]);
  useEffect(() => { loadCityData(city2Name, setLocation2, setLoading2); }, [city2Name]);

  // 单个城市卡片渲染
  const renderCard = (location, loading, cityName) => {
    if (loading) return <div className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-center h-64">
      <div className="flex items-center gap-2 text-gray-400">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span>Loading {cityName}...</span>
      </div>
    </div>;

    if (!location) return <div className="bg-white rounded-xl shadow-sm p-6 text-center text-gray-500">
      <p>Data unavailable for {cityName}</p>
    </div>;

    return <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-2xl font-semibold mb-2">{location.name}</h2>
      <p className="text-gray-500 mb-4">Air Quality Index</p>
      {/* data.current.aqi */}
      <div className="text-5xl font-bold mb-6">{location.aqi}</div>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium">Status</span>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getStatusColor(location.status) }} />
            <span className="font-semibold capitalize">{location.status}</span>
          </div>
        </div>
        {/* data.current.pm25 */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium">PM2.5</span>
          <span className="font-semibold">{location.pm25 != null ? location.pm25.toFixed(1) : "—"} μg/m³</span>
        </div>
        {/* data.current.humidity */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium">Humidity</span>
          <span className="font-semibold">{location.humidity != null ? location.humidity : "—"}%</span>
        </div>
        {/* data.current.temperature */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium">Temperature</span>
          <span className="font-semibold">{location.temperature != null ? location.temperature : "—"}°C</span>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm font-medium mb-2">Health Advisory</p>
          <p className="text-sm text-gray-600">{location.description}</p>
        </div>
      </div>
    </div>;
  };

  return <div className="max-w-6xl mx-auto space-y-6">
    <h1 className="text-3xl font-bold">Compare Locations</h1>

    {/* Location Selectors — 城市名来自静态列表，AQI 数据来自 API */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium mb-2">Select First Location</label>
        <select
          value={city1Name}
          onChange={(e) => setCity1Name(e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {staticLocations.map((loc) => <option key={loc.id} value={loc.name}>
              {loc.name}
            </option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Select Second Location</label>
        <select
          value={city2Name}
          onChange={(e) => setCity2Name(e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {staticLocations.map((loc) => <option key={loc.id} value={loc.name}>
              {loc.name}
            </option>)}
        </select>
      </div>
    </div>

    {/* Comparison Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {renderCard(location1, loading1, city1Name)}
      {renderCard(location2, loading2, city2Name)}
    </div>

    {/* Comparison Summary — 只在两个城市数据都加载完成后显示 */}
    {location1 && location2 && !loading1 && !loading2 && <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-4">Comparison Summary</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
          <span className="font-medium">AQI Difference</span>
          <span className="text-2xl font-bold text-blue-600">
            {Math.abs(location1.aqi - location2.aqi).toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
          <span className="font-medium">Better Air Quality</span>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-green-700">
              {location1.aqi < location2.aqi ? location1.name : location2.name}
            </span>
            <ArrowRight className="w-5 h-5 text-green-700" />
          </div>
        </div>
        {location1.pm25 != null && location2.pm25 != null && <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
          <span className="font-medium">Lower PM2.5</span>
          <span className="text-lg font-semibold text-orange-700">
            {location1.pm25 < location2.pm25 ? location1.name : location2.name}
            {" "}({Math.min(location1.pm25, location2.pm25).toFixed(1)} μg/m³)
          </span>
        </div>}
      </div>
    </div>}
  </div>;
}
__name(CompareLocationsPage, "CompareLocationsPage");
export {
  CompareLocationsPage
};
