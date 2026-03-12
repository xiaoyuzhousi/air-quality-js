var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
const locations = [
  {
    id: "1",
    name: "Kuala Lumpur",
    lat: 3.139,
    lng: 101.687,
    aqi: 214.78,
    status: "hazardous",
    description: "Air quality is hazardous. Stay indoors and avoid all outdoor activities!",
    forecast: [198, 205, 210, 214, 220, 208, 195]
  },
  {
    id: "2",
    name: "Subang Jaya",
    lat: 3.0833,
    lng: 101.5833,
    aqi: 98.5,
    status: "moderate",
    description: "Air quality is moderate. Sensitive groups should limit prolonged outdoor exertion.",
    forecast: [92, 95, 97, 98, 101, 96, 93]
  },
  {
    id: "3",
    name: "Shah Alam",
    lat: 3.0733,
    lng: 101.5185,
    aqi: 105.2,
    status: "unhealthy",
    description: "Air quality is unhealthy for sensitive groups. Consider reducing outdoor activities.",
    forecast: [98, 101, 103, 105, 108, 104, 100]
  },
  {
    id: "4",
    name: "Penang",
    lat: 5.414,
    lng: 100.329,
    aqi: 25.38,
    status: "good",
    description: "Air quality is excellent. Perfect day for outdoor activities!",
    forecast: [28, 26, 24, 25, 23, 27, 25]
  },
  {
    id: "5",
    name: "Johor Bahru",
    lat: 1.492,
    lng: 103.742,
    aqi: 156.23,
    status: "unhealthy",
    description: "Air quality is unhealthy. Consider staying indoors and wearing a mask.",
    forecast: [145, 150, 153, 156, 160, 158, 152]
  },
  {
    id: "6",
    name: "Ipoh",
    lat: 4.597,
    lng: 101.09,
    aqi: 89.45,
    status: "moderate",
    description: "Air quality is moderate. Sensitive groups should limit prolonged outdoor exertion.",
    forecast: [82, 85, 88, 89, 91, 87, 84]
  },
  {
    id: "7",
    name: "Kota Kinabalu",
    lat: 5.979,
    lng: 116.075,
    aqi: 45.67,
    status: "good",
    description: "Air quality is excellent. Great visibility and fresh air today!",
    forecast: [42, 44, 46, 45, 43, 47, 44]
  },
  {
    id: "8",
    name: "Kuching",
    lat: 1.553,
    lng: 110.359,
    aqi: 178.92,
    status: "unhealthy",
    description: "Air quality is very unhealthy. Everyone should reduce outdoor activities.",
    forecast: [165, 170, 175, 179, 182, 176, 170]
  },
  {
    id: "9",
    name: "Melaka",
    lat: 2.189,
    lng: 102.251,
    aqi: 112.34,
    status: "unhealthy",
    description: "Air quality is unhealthy for sensitive groups. Limit prolonged outdoor exposure.",
    forecast: [105, 108, 110, 112, 115, 111, 107]
  },
  {
    id: "10",
    name: "Putrajaya",
    lat: 2.926,
    lng: 101.696,
    aqi: 67.89,
    status: "moderate",
    description: "Air quality is satisfactory with little to no risk for most people.",
    forecast: [62, 65, 67, 68, 70, 66, 64]
  },
  {
    id: "11",
    name: "Petaling Jaya",
    lat: 3.1073,
    lng: 101.6067,
    aqi: 110.5,
    status: "unhealthy",
    description: "Air quality is unhealthy. Sensitive groups should avoid outdoor activities.",
    forecast: [103, 106, 108, 110, 113, 109, 105]
  },
  {
    id: "12",
    name: "Klang",
    lat: 3.044,
    lng: 101.4456,
    aqi: 125.6,
    status: "unhealthy",
    description: "Air quality is unhealthy. Limit outdoor activities and wear a mask.",
    forecast: [118, 121, 123, 125, 128, 124, 120]
  },
  {
    id: "13",
    name: "Kota Bharu",
    lat: 6.1248,
    lng: 102.2389,
    aqi: 38.2,
    status: "good",
    description: "Air quality is good. Enjoy outdoor activities!",
    forecast: [35, 37, 38, 39, 36, 40, 37]
  },
  {
    id: "14",
    name: "Kuantan",
    lat: 3.8077,
    lng: 103.326,
    aqi: 55.4,
    status: "moderate",
    description: "Air quality is acceptable. Some pollutants may affect very sensitive individuals.",
    forecast: [50, 52, 54, 55, 57, 53, 51]
  },
  {
    id: "15",
    name: "Alor Setar",
    lat: 6.1248,
    lng: 100.3678,
    aqi: 42.1,
    status: "good",
    description: "Air quality is good. Safe for all outdoor activities.",
    forecast: [39, 41, 42, 43, 40, 44, 41]
  },
  {
    id: "16",
    name: "Seremban",
    lat: 2.7297,
    lng: 101.9381,
    aqi: 78.3,
    status: "moderate",
    description: "Air quality is moderate. Enjoy outdoor activities with some caution.",
    forecast: [72, 75, 77, 78, 80, 76, 73]
  }
];
function getStatusColor(status) {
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
      return "#9ca3af";
  }
}
__name(getStatusColor, "getStatusColor");
function getStatusLabel(status) {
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
__name(getStatusLabel, "getStatusLabel");
function getStatusBg(status) {
  switch (status) {
    case "good":
      return "#f0fdf4";
    case "moderate":
      return "#fefce8";
    case "unhealthy":
      return "#fff7ed";
    case "hazardous":
      return "#fef2f2";
    default:
      return "#f9fafb";
  }
}
__name(getStatusBg, "getStatusBg");
export {
  getStatusBg,
  getStatusColor,
  getStatusLabel,
  locations
};
