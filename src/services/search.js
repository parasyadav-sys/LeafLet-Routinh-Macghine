// export async function searchPlaces(query) {
//   if (!query) return [];

//   const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&addressdetails=1&limit=5`;

//   const res = await fetch(url);
//   const data = await res.json();

//   return data.map((item) => ({
//     name: item.display_name,
//     lat: parseFloat(item.lat),
//     lng: parseFloat(item.lon),
//   }));
// }

// export async function searchPlaces(query) {
//   if (!query) return [];

//   const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`;

//   const res = await fetch(url, {
//     headers: {
//       "Accept": "application/json",
//     },
//   });

//   const data = await res.json();

//   return data.map((item) => ({
//     name: item.display_name,
//     lat: parseFloat(item.lat),
//     lng: parseFloat(item.lon),
//   }));
// }

const OPENCAGE_API_KEY = "0b71c6b4652942b4ae43f592f794c6d9";

export async function searchPlaces(query) {
  if (!query) return [];

  const url = `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(
    query
  )}&key=${OPENCAGE_API_KEY}&limit=5&no_annotations=1`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.results) return [];

  return data.results.map((item) => ({
    name: item.formatted,
    lat: item.geometry.lat,
    lng: item.geometry.lng,
  }));
}