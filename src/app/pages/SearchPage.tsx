import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { useNavigate } from "react-router";
import { locations, getStatusColor } from "../data/locations";

export function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredLocations = locations.filter((location) =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Search Locations</h1>

      {/* Search Input */}
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search for a city..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Results */}
      <div className="space-y-4">
        {filteredLocations.length > 0 ? (
          filteredLocations.map((location) => (
            <div
              key={location.id}
              onClick={() => navigate(`/location/${encodeURIComponent(location.name)}`)}
              className="bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{location.name}</h3>
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="text-3xl font-bold">{location.aqi}</div>
                      <p className="text-sm text-gray-500">AQI Index</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: getStatusColor(location.status) }}
                      ></div>
                      <span className="text-sm font-medium capitalize">{location.status}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-gray-600">{location.description}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-gray-500">
            <SearchIcon className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No locations found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
