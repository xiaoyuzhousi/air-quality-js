var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useNavigate } from "react-router";
import { Navigation, Loader2, MapPin, X, AlertTriangle, Wind, Droplets } from "lucide-react";
import { locations as staticLocations, getStatusColor } from "../data/locations";
import { fetchAirQualityByCoords, fetchAirQualityByCity, apiDataToLocation } from "../services/api";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
L.Icon.Default.mergeOptions({ iconUrl, shadowUrl: iconShadow });

function createAqiIcon(status, aqi) {
  const color = getStatusColor(status);
  const html = `
    <div style="position:relative;display:flex;flex-direction:column;align-items:center;width:44px;">
      <div style="background:${color};border:3px solid white;border-radius:50%;width:40px;height:40px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.4);font-size:10px;font-weight:900;color:white;text-shadow:0 1px 3px rgba(0,0,0,0.6);line-height:1;">${Math.round(aqi)}</div>
      <div style="width:0;height:0;border-left:7px solid transparent;border-right:7px solid transparent;border-top:9px solid ${color};margin-top:-1px;filter:drop-shadow(0 2px 2px rgba(0,0,0,0.2));"></div>
    </div>
  `;
  return L.divIcon({ html, className: "leaflet-aqi-marker", iconSize: [44, 54], iconAnchor: [22, 54], popupAnchor: [0, -58] });
}
__name(createAqiIcon, "createAqiIcon");

function MapFlyTo({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.5 });
  }, [center, zoom, map]);
  return null;
}
__name(MapFlyTo, "MapFlyTo");

function HomePage() {
  const navigate = useNavigate();
  // 动态城市数据：从后端 API 加载后填充
  const [locations, setLocations] = useState([]);
  const [loadingCities, setLoadingCities] = useState(true);
  const [userLocation, setUserLocation] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [flyTarget, setFlyTarget] = useState(null);
  const [hazardAlert, setHazardAlert] = useState(null);
  const markerRefs = useRef({});

  // 页面加载时：批量请求所有城市的实时数据
  // 使用 Promise.allSettled 确保即使某个城市失败也不影响其他城市
  useEffect(() => {
    Promise.allSettled(
      staticLocations.map(loc => fetchAirQualityByCity(loc.name))
    ).then(results => {
      const merged = staticLocations.map((loc, i) => {
        const r = results[i];
        if (r.status === "fulfilled") {
          return apiDataToLocation(loc, r.value);
        }
        // 单个城市请求失败时使用占位数据，不影响整体渲染
        return { ...loc, aqi: 0, status: "moderate", description: "Data unavailable", forecast: [], forecast7d: [] };
      });
      setLocations(merged);
      // 检查是否有 hazardous 城市，有则弹出警告
      const hazardous = merged.filter(l => l.status === "hazardous");
      if (hazardous.length > 0) setHazardAlert(hazardous[0]);
    }).finally(() => setLoadingCities(false));
  }, []);

  // Get My Location 按钮：获取用户坐标 → 调用坐标 API → 展示最近城市数据
  const handleGetLocation = /* @__PURE__ */ __name(() => {
    setIsLocating(true);
    setLocationError(null);
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      setIsLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        setFlyTarget({ center: [latitude, longitude], zoom: 10 });
        try {
          // 调用接口一：按经纬度获取该位置的空气质量
          const apiData = await fetchAirQualityByCoords(latitude, longitude);
          // 在静态城市列表中找匹配的城市（用于获取 id 等信息）
          const nearestStatic = staticLocations.find(
            l => l.name.toLowerCase() === apiData.city.toLowerCase()
          ) || { id: "user", lat: latitude, lng: longitude };
          const locationObj = apiDataToLocation(
            { ...nearestStatic, lat: latitude, lng: longitude },
            apiData
          );
          setSelectedLocation(locationObj);
          if (locationObj.status === "hazardous") setHazardAlert(locationObj);
        } catch {
          setLocationError("Unable to fetch air quality data for your location.");
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        let msg = "Unable to retrieve your location";
        if (error.code === error.PERMISSION_DENIED) msg = "Location access denied.";
        else if (error.code === error.POSITION_UNAVAILABLE) msg = "Location information unavailable.";
        else if (error.code === error.TIMEOUT) msg = "Location request timed out.";
        setLocationError(msg);
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 1e4, maximumAge: 0 }
    );
  }, "handleGetLocation");

  const handleMarkerClick = /* @__PURE__ */ __name((loc) => {
    setSelectedLocation(loc);
    if (loc.status === "hazardous") setHazardAlert(loc);
  }, "handleMarkerClick");

  const goodCount = locations.filter((l) => l.status === "good").length;
  const hazardCount = locations.filter((l) => l.status === "hazardous" || l.status === "unhealthy").length;

  return <div className="space-y-6 relative">

    {/* HAZARD ALERT MODAL */}
    {hazardAlert && <div className="fixed inset-0 z-[9999] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setHazardAlert(null)} />
        <div className="relative z-10 bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
          <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-white/80 text-sm font-medium uppercase tracking-wider">Air Quality Alert</p>
              <h2 className="text-white text-xl font-bold">{hazardAlert.name} — Hazardous</h2>
            </div>
            <button onClick={() => setHazardAlert(null)} className="ml-auto w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="px-6 py-5 space-y-4">
            <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-200">
              <span className="text-3xl font-black text-red-600">{hazardAlert.aqi.toFixed(1)}</span>
              <div>
                <p className="font-semibold text-red-800">AQI Index</p>
                <p className="text-xs text-red-600">Extremely Hazardous Level</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p className="flex items-start gap-2"><span className="text-red-500">⚠</span> Stay indoors and keep windows and doors closed.</p>
              <p className="flex items-start gap-2"><span className="text-red-500">⚠</span> Avoid all outdoor physical activities immediately.</p>
              <p className="flex items-start gap-2"><span className="text-red-500">⚠</span> Wear N95 mask if you must go outside.</p>
              <p className="flex items-start gap-2"><span className="text-red-500">⚠</span> Sensitive groups (elderly, children, asthma) face severe risk.</p>
              <p className="flex items-start gap-2"><span className="text-red-500">⚠</span> Use air purifiers indoors and monitor updates closely.</p>
            </div>
            <button onClick={() => setHazardAlert(null)} className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-colors">
              I Understand — Close Warning
            </button>
          </div>
        </div>
      </div>}

    {/* Quick Stats — 数据从 API 加载后更新 */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <h3 className="text-sm font-medium opacity-90 mb-2">Total Locations</h3>
        <div className="text-3xl font-bold">{loadingCities ? "—" : locations.length}</div>
      </div>
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
        <h3 className="text-sm font-medium opacity-90 mb-2">Good Air Quality</h3>
        <div className="text-3xl font-bold">{loadingCities ? "—" : goodCount}</div>
      </div>
      <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white">
        <h3 className="text-sm font-medium opacity-90 mb-2">Needs Attention</h3>
        <div className="text-3xl font-bold">{loadingCities ? "—" : hazardCount}</div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* MAP */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div>
            <h2 className="text-xl font-semibold">Air Quality Map</h2>
            <p className="text-sm text-gray-500">Click a marker to see details</p>
          </div>
          <button
            onClick={handleGetLocation}
            disabled={isLocating}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed shadow-sm text-sm font-medium"
          >
            {isLocating ? <><Loader2 className="w-4 h-4 animate-spin" />Locating...</> : <><Navigation className="w-4 h-4" />Get My Location</>}
          </button>
        </div>
        {locationError && <div className="mx-4 mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
            <X className="w-4 h-4 flex-shrink-0" />{locationError}
          </div>}
        <div style={{ height: 520, position: "relative" }}>
          {/* 地图数据加载中的遮罩 */}
          {loadingCities && <div className="absolute inset-0 bg-white/70 z-[1000] flex items-center justify-center">
            <div className="flex items-center gap-2 text-gray-500">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm font-medium">Loading air quality data...</span>
            </div>
          </div>}
          {/* 地图底图：直接请求 OpenStreetMap，无需后端 */}
          <MapContainer center={[4.5, 109]} zoom={5} style={{ height: "100%", width: "100%" }} scrollWheelZoom={true} zoomControl={true}>
            {flyTarget && <MapFlyTo center={flyTarget.center} zoom={flyTarget.zoom} />}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {/* AQI 标记：数据来自后端，status 决定颜色，aqi 显示数值 */}
            {locations.map((loc) => <Marker
              key={loc.id}
              position={[loc.lat, loc.lng]}
              icon={createAqiIcon(loc.status, loc.aqi)}
              ref={(ref) => {
                if (ref) markerRefs.current[loc.id] = ref;
              }}
              eventHandlers={{ click: /* @__PURE__ */ __name(() => handleMarkerClick(loc), "click") }}
            >
                <Popup>
                  <div style={{ textAlign: "center", minWidth: 100 }}>
                    <p style={{ fontWeight: "bold", fontSize: 15, margin: "0 0 4px" }}>{loc.name}</p>
                    <p style={{ fontSize: 22, fontWeight: 900, color: getStatusColor(loc.status), margin: 0 }}>{loc.aqi.toFixed(1)}</p>
                    <p style={{ fontSize: 11, color: getStatusColor(loc.status), textTransform: "capitalize", margin: "2px 0 0" }}>{loc.status}</p>
                  </div>
                </Popup>
              </Marker>)}
            {userLocation && <Marker
              position={[userLocation.lat, userLocation.lng]}
              icon={L.divIcon({ html: `<div style="width:16px;height:16px;background:#3b82f6;border:3px solid white;border-radius:50%;box-shadow:0 0 0 4px rgba(59,130,246,0.3);"></div>`, className: "", iconSize: [16, 16], iconAnchor: [8, 8] })}
            >
                <Popup><b style={{ color: "#3b82f6" }}>Your Location</b></Popup>
              </Marker>}
          </MapContainer>
        </div>
        <div className="px-6 py-3 border-t flex flex-wrap gap-4">
          {[
            { color: "#4ade80", label: "Good (0–50)" },
            { color: "#facc15", label: "Moderate (51–100)" },
            { color: "#fb923c", label: "Unhealthy (101–150)" },
            { color: "#ef4444", label: "Hazardous (151+)" }
          ].map(({ color, label }) => <div key={label} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-white shadow" style={{ background: color }} />
              <span className="text-xs text-gray-600">{label}</span>
            </div>)}
        </div>
      </div>

      {/* SIDE PANEL */}
      <div className="space-y-4">
        {selectedLocation ? <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4" style={{ background: `linear-gradient(135deg, ${getStatusColor(selectedLocation.status)}22, ${getStatusColor(selectedLocation.status)}44)` }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">{selectedLocation.name}</h3>
                  <p className="text-sm text-gray-500 capitalize">{selectedLocation.status}</p>
                </div>
                <button onClick={() => setSelectedLocation(null)} className="w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="text-5xl font-black mt-3" style={{ color: getStatusColor(selectedLocation.status) }}>
                {selectedLocation.aqi.toFixed(1)}
              </div>
              <p className="text-xs text-gray-500 mt-1">AQI Index</p>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: getStatusColor(selectedLocation.status) + "33" }}>
                  <Wind className="w-4 h-4" style={{ color: getStatusColor(selectedLocation.status) }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Status</p>
                  <p className="text-sm font-semibold capitalize">{selectedLocation.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Coordinates</p>
                  <p className="text-sm font-semibold">{selectedLocation.lat.toFixed(3)}, {selectedLocation.lng.toFixed(3)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Droplets className="w-4 h-4 text-purple-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Advisory</p>
                  <p className="text-sm font-semibold">{selectedLocation.description}</p>
                </div>
              </div>
              <div className="mt-2">
                <p className="text-xs text-gray-500 mb-2">AQI Scale</p>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "linear-gradient(to right, #4ade80, #facc15, #fb923c, #ef4444)" }} />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>0</span><span>50</span><span>100</span><span>150</span><span>300+</span></div>
              </div>
              <button
                onClick={() => navigate(`/location/${encodeURIComponent(selectedLocation.name)}`)}
                className="w-full py-2.5 mt-1 rounded-xl text-sm font-semibold text-white transition-colors"
                style={{ background: getStatusColor(selectedLocation.status) }}
              >
                View Full Details →
              </button>
            </div>
          </div> : <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center justify-center text-center h-64">
            <MapPin className="w-10 h-10 text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">Click a map marker</p>
            <p className="text-sm text-gray-400 mt-1">or use Get My Location</p>
          </div>}

        {/* City quick list */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <p className="text-sm font-semibold text-gray-700 mb-3">All Cities</p>
          {loadingCities ? (
            // 骨架屏：API 加载中时显示占位动画
            <div className="space-y-2">
              {staticLocations.map(loc => (
                <div key={loc.id} className="h-10 bg-gray-100 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {locations.map((loc) => <div key={loc.id} className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setSelectedLocation(loc);
                      setFlyTarget({ center: [loc.lat, loc.lng], zoom: 10 });
                      if (loc.status === "hazardous") setHazardAlert(loc);
                    }}
                    className="flex-1 flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
                  >
                    <span className="text-sm font-medium">{loc.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold" style={{ color: getStatusColor(loc.status) }}>{loc.aqi.toFixed(0)}</span>
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: getStatusColor(loc.status) }} />
                    </div>
                  </button>
                  <button
                    onClick={() => navigate(`/location/${encodeURIComponent(loc.name)}`)}
                    className="px-2 py-2 text-xs text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors font-medium flex-shrink-0"
                    title="View details"
                  >
                    →
                  </button>
                </div>)}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>;
}
__name(HomePage, "HomePage");
export {
  HomePage
};
