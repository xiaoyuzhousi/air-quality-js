# 完整代码导出 - 空气质量监控仪表板

## 📦 src/app/data/locations.ts

```typescript
export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  aqi: number;
  status: "good" | "moderate" | "unhealthy" | "hazardous";
  description: string;
}

export const locations: Location[] = [
  {
    id: "1",
    name: "Kuala Lumpur",
    lat: 3.139,
    lng: 101.687,
    aqi: 214.78,
    status: "hazardous",
    description: "Air quality is good. Enjoy outdoor activities!",
  },
  {
    id: "2",
    name: "Penang",
    lat: 5.414,
    lng: 100.329,
    aqi: 25.38,
    status: "good",
    description: "Air quality is unhooly. Limit outdoor activities!",
  },
  {
    id: "3",
    name: "Johor Bahru",
    lat: 1.492,
    lng: 103.742,
    aqi: 156.23,
    status: "unhealthy",
    description: "Air quality is unhealthy. Consider staying indoors.",
  },
  {
    id: "4",
    name: "Ipoh",
    lat: 4.597,
    lng: 101.090,
    aqi: 89.45,
    status: "moderate",
    description: "Air quality is moderate. Sensitive groups should limit prolonged outdoor exertion.",
  },
  {
    id: "5",
    name: "Kota Kinabalu",
    lat: 5.979,
    lng: 116.075,
    aqi: 45.67,
    status: "good",
    description: "Air quality is excellent. Perfect day for outdoor activities!",
  },
  {
    id: "6",
    name: "Kuching",
    lat: 1.553,
    lng: 110.359,
    aqi: 178.92,
    status: "unhealthy",
    description: "Air quality is poor. Everyone should reduce outdoor activities.",
  },
  {
    id: "7",
    name: "Melaka",
    lat: 2.189,
    lng: 102.251,
    aqi: 112.34,
    status: "moderate",
    description: "Air quality is acceptable. Some pollutants may be present.",
  },
  {
    id: "8",
    name: "Putrajaya",
    lat: 2.926,
    lng: 101.696,
    aqi: 67.89,
    status: "moderate",
    description: "Air quality is satisfactory with little to no risk.",
  },
];

export function getStatusColor(status: string): string {
  switch (status) {
    case "good":
      return "#4ade80";
    case "moderate":
      return "#facc15";
    case "unhealthy":
      return "#fb923c";
    case "hazardous":
      return "#ef4444";
    default:
      return "#gray-400";
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case "good":
      return "Good";
    case "moderate":
      return "Moderate";
    case "unhealthy":
      return "Unhealthy";
    case "hazardous":
      return "Hazardous";
    default:
      return "Unknown";
  }
}
```

## 📦 src/app/components/Layout.tsx

```typescript
import { Outlet, Link, useLocation } from "react-router";
import { Home, Search, Heart, Settings, UserCircle } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 text-xl font-semibold">
              <Home className="w-6 h-6" />
              Dashboard
            </Link>
            <nav className="flex gap-6">
              <Link
                to="/"
                className={`py-2 border-b-2 transition-colors ${
                  location.pathname === "/"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                Home
              </Link>
              <Link
                to="/compare"
                className={`py-2 border-b-2 transition-colors ${
                  location.pathname === "/compare"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                Compare Locations
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <UserCircle className="w-8 h-8 text-gray-600" />
            <div className="w-10 h-10 rounded-full bg-pink-400 flex items-center justify-center text-white">
              A
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-[calc(100vh-73px)]">
          <nav className="p-4 space-y-2">
            <Link
              to="/"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === "/"
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Home className="w-5 h-5" />
              Home
            </Link>
            <Link
              to="/search"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/search")
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Search className="w-5 h-5" />
              Search
            </Link>
            <Link
              to="/favorites"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/favorites")
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Heart className="w-5 h-5" />
              Favorites
            </Link>
            <Link
              to="/settings"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/settings")
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Settings className="w-5 h-5" />
              Settings
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

## 📦 src/app/pages/HomePage.tsx

```typescript
import { useState } from "react";
import { useNavigate } from "react-router";
import { Navigation, Loader2, MapPin } from "lucide-react";
import { locations, getStatusColor } from "../data/locations";

export function HomePage() {
  const navigate = useNavigate();
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleLocationClick = (cityName: string) => {
    navigate(\`/location/\${encodeURIComponent(cityName)}\`);
  };

  const handleGetLocation = () => {
    setIsLocating(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        setIsLocating(false);
        console.log("User location:", { lat: latitude, lng: longitude });
      },
      (error) => {
        let errorMessage = "Unable to retrieve your location";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied. Please enable location permissions.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out.";
            break;
        }
        setLocationError(errorMessage);
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <div className="space-y-6">
      {/* Quick Stats Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Total Locations</h3>
          <div className="text-3xl font-bold">{locations.length}</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Good Air Quality</h3>
          <div className="text-3xl font-bold">
            {locations.filter(l => l.status === "good").length}
          </div>
        </div>
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Needs Attention</h3>
          <div className="text-3xl font-bold">
            {locations.filter(l => l.status === "hazardous" || l.status === "unhealthy").length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map Placeholder Section with Location Button */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold">Air Quality Map</h2>
              <p className="text-sm text-gray-500 mt-1">Interactive map view</p>
            </div>
            <button
              onClick={handleGetLocation}
              disabled={isLocating}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed shadow-sm"
            >
              {isLocating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Locating...
                </>
              ) : (
                <>
                  <Navigation className="w-4 h-4" />
                  Get My Location
                </>
              )}
            </button>
          </div>

          {/* Location Status */}
          {userLocation && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-green-800 mb-1">Location Acquired Successfully!</p>
                <div className="space-y-1">
                  <p className="text-xs text-green-700">
                    <span className="font-medium">Latitude:</span> {userLocation.lat.toFixed(6)}
                  </p>
                  <p className="text-xs text-green-700">
                    <span className="font-medium">Longitude:</span> {userLocation.lng.toFixed(6)}
                  </p>
                  <p className="text-xs text-green-600 mt-2 italic">
                    These coordinates can be used with any map API
                  </p>
                </div>
              </div>
            </div>
          )}

          {locationError && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-red-800 mb-1">Location Error</p>
                <p className="text-xs text-red-600">{locationError}</p>
              </div>
            </div>
          )}

          {/* Map Placeholder */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-blue-200">
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Interactive Map View</h3>
              <p className="text-sm text-gray-600 mb-4 max-w-md">
                Map visualization showing all monitored locations with real-time air quality data
              </p>
              {userLocation && (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>Your location: {userLocation.lat.toFixed(2)}, {userLocation.lng.toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Air Quality Levels</p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-400 border-2 border-white shadow"></div>
                <span className="text-sm">Good (0-50)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-yellow-400 border-2 border-white shadow"></div>
                <span className="text-sm">Moderate (51-100)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-orange-400 border-2 border-white shadow"></div>
                <span className="text-sm">Unhealthy (101-150)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow"></div>
                <span className="text-sm">Hazardous (151+)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Location Cards */}
        <div className="space-y-6">
          {/* Kuala Lumpur Card */}
          <div 
            className="bg-white rounded-2xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleLocationClick("Kuala Lumpur")}
          >
            <h3 className="text-2xl font-semibold mb-2">Kuala Lumpur</h3>
            <p className="text-gray-500 mb-4">Air Quality</p>
            <div className="text-5xl font-bold mb-4">214.78</div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-semibold">Air Quality</span>
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
            </div>
            <p className="text-gray-600">
              Air quality is hazardous. Stay indoors and avoid outdoor activities!
            </p>
          </div>

          {/* Penang Card */}
          <div 
            className="bg-white rounded-2xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleLocationClick("Penang")}
          >
            <h3 className="text-2xl font-semibold mb-2">Penang</h3>
            <p className="text-gray-500 mb-4">Air Quality</p>
            <div className="text-5xl font-bold mb-4">25.38</div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-semibold">Air Quality</span>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            {/* Progress Bar */}
            <div className="h-2 bg-gray-200 rounded-full mb-3 overflow-hidden">
              <div className="h-full bg-green-400" style={{ width: "15%" }}></div>
            </div>
            <p className="text-gray-600 mb-2">
              Air quality is good. Perfect for outdoor activities!
            </p>
            <p className="text-gray-600 text-sm">
              Enjoy the fresh air and beautiful weather today.
            </p>
          </div>
        </div>
      </div>

      {/* All Locations Grid */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">All Monitored Locations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {locations.map((location) => (
            <div
              key={location.id}
              onClick={() => handleLocationClick(location.name)}
              className="bg-white rounded-xl shadow-sm p-4 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold">{location.name}</h4>
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getStatusColor(location.status) }}
                ></div>
              </div>
              <div className="text-3xl font-bold mb-1">{location.aqi}</div>
              <p className="text-sm text-gray-500 capitalize">{location.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

## 其他页面代码见下一条消息...

由于字数限制，我会在下一条消息中提供其他页面的代码。
