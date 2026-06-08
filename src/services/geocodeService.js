// export const getCoordinates = async (location) => {
//   const response = await fetch(
//     `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
//       location
//     )}&format=json&limit=1`
//   );

//   const data = await response.json();

//   if (!data.length) {
//     throw new Error(`Location not found: ${location}`);
//   }

//   return {
//     name: location,
//     lat: parseFloat(data[0].lat),
//     lng: parseFloat(data[0].lon),
//   };
// };

const OPENCAGE_API_KEY = "0b71c6b4652942b4ae43f592f794c6d9";

// Convert single location → lat/lng
export const getCoordinates = async (location) => {
  if (!location) throw new Error("Empty location");

  const url = `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(
    location
  )}&key=${OPENCAGE_API_KEY}&limit=1&no_annotations=1`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`Location not found: ${location}`);
  }

  return {
    name: data.results[0].formatted,
    lat: data.results[0].geometry.lat,
    lng: data.results[0].geometry.lng,
  };
};