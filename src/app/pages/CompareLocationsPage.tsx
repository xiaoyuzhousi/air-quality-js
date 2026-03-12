import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { locations, getStatusColor } from "../data/locations";

export function CompareLocationsPage() {
  const [location1, setLocation1] = useState(locations[0]);
  const [location2, setLocation2] = useState(locations[1]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Compare Locations</h1>

      {/* Location Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Select First Location</label>
          <select
            value={location1.id}
            onChange={(e) => {
              const selected = locations.find((loc) => loc.id === e.target.value);
              if (selected) setLocation1(selected);
            }}
            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Select Second Location</label>
          <select
            value={location2.id}
            onChange={(e) => {
              const selected = locations.find((loc) => loc.id === e.target.value);
              if (selected) setLocation2(selected);
            }}
            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Location 1 */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl font-semibold mb-2">{location1.name}</h2>
          <p className="text-gray-500 mb-4">Air Quality Index</p>
          <div className="text-5xl font-bold mb-6">{location1.aqi}</div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium">Status</span>
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getStatusColor(location1.status) }}
                ></div>
                <span className="font-semibold capitalize">{location1.status}</span>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium mb-2">Health Advisory</p>
              <p className="text-sm text-gray-600">{location1.description}</p>
            </div>
          </div>
        </div>

        {/* Location 2 */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl font-semibold mb-2">{location2.name}</h2>
          <p className="text-gray-500 mb-4">Air Quality Index</p>
          <div className="text-5xl font-bold mb-6">{location2.aqi}</div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium">Status</span>
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getStatusColor(location2.status) }}
                ></div>
                <span className="font-semibold capitalize">{location2.status}</span>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium mb-2">Health Advisory</p>
              <p className="text-sm text-gray-600">{location2.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Summary */}
      <div className="bg-white rounded-xl shadow-sm p-6">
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
        </div>
      </div>
    </div>
  );
}
