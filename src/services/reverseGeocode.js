const OPENCAGE_API_KEY = "0b71c6b4652942b4ae43f592f794c6d9";

export async function reverseGeocode(
  lat,
  lng
) {
  const url =
    `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lng}&key=${OPENCAGE_API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  return {
    id: Date.now(),
    name:
      data.results?.[0]?.formatted ||
      `${lat}, ${lng}`,
    lat,
    lng,
  };
}