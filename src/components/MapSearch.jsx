// import { useState } from "react";
// import { useMap } from "react-leaflet";
// import { searchPlaces } from "../services/search";

// export default function MapSearch(  setIgnoreMapClick,) {
//   const map = useMap();

//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState([]);

//   const handleSearch = async (value) => {
//     setQuery(value);

//     if (value.length < 3) {
//       setResults([]);
//       return;
//     }

//     const data = await searchPlaces(value);
//     setResults(data);
//   };

//   return (
//     <div
//       style={{
//         position: "absolute",
//         top: 10,
//         left: 10,
//         zIndex: 2000,
//         width: 300,
//       }}
//     >
//       <input
//         value={query}
//         placeholder="Search location..."
//         onChange={(e) => handleSearch(e.target.value)}
//         style={{
//           width: "100%",
//           padding: "8px",
//         }}
//       />

//       {results.length > 0 && (
//         <div
//           style={{
//             background: "#fff",
//             border: "1px solid #ddd",
//             maxHeight: 200,
//             overflowY: "auto",
//           }}
//         >
//           {results.map((place, i) => (
//             <div
//               key={i}

//               onClick={() => {
//                 map.flyTo(
//                   [place.lat, place.lng],
//                   16
//                 );

//                 setQuery(place.name);
//                 setResults([]);
//               }}
//               style={{
//                 padding: 8,
//                 cursor: "pointer",
//               }}
//             >
//               {place.name}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import { useState } from "react";
import { searchPlaces } from "../services/search";

export default function MapSearch({
  setSearchedLocation,
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (value) => {
    setQuery(value);

    if (value.length < 3) {
      setResults([]);
      return;
    }

    const data = await searchPlaces(value);
    setResults(data);
  };

  return (
    <div
      style={{
        width: "100%",
        position: "relative",
      }}
    >
      <input
        value={query}
        placeholder="Search location..."
        onChange={(e) =>
          handleSearch(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          boxSizing: "border-box",
        }}
      />

      {results.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "#fff",
            border: "1px solid #ddd",
            zIndex: 9999,
            maxHeight: "250px",
            overflowY: "auto",
          }}
        >
          {results.map((place, i) => (
            <div
              key={i}
              onClick={() => {
                setQuery(place.name);

                setSearchedLocation({
                  lat: place.lat,
                  lng: place.lng,
                  name: place.name,
                });

                setResults([]);
              }}
              style={{
                padding: "10px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              {place.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}