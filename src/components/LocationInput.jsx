// import { useState } from "react";
// import { searchPlaces } from "../services/search";

// export default function LocationInput({
//   value,
//   onChange,
//   placeholder,
// }) {
//   const [results, setResults] = useState([]);

//   const handleSearch = async (text) => {
//     onChange(text);

//     if (text.length < 3) {
//       setResults([]);
//       return;
//     }

//     const data = await searchPlaces(text);
//     setResults(data);
//   };

//   return (
//     <div style={{ position: "relative" }}>
//       {/* Input */}
//       <input
//         value={value}
//         placeholder={placeholder}
//         onChange={(e) => handleSearch(e.target.value)}
//         style={{
//           width: "300px",
//           padding: "8px",
//         }}
//       />

//       {/* Dropdown */}
//       {results.length > 0 && (
//         <div
//           style={{
//             position: "absolute",
//             top: "100%",
//             left: 0,
//             right: 0,
//             background: "white",
//             border: "1px solid #ddd",
//             zIndex: 1000,
//             maxHeight: "200px",
//             overflowY: "auto",
//           }}
//         >
//           {results.map((place, i) => (
//             <div
//               key={i}
//               onClick={() => {
//                 onChange(place.name);
//                 setResults([]);
//               }}
//               style={{
//                 padding: "8px",
//                 cursor: "pointer",
//                 borderBottom: "1px solid #eee",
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

// // this is for nomination search results, not live location

// import { useEffect, useState } from "react";
// import { searchPlaces } from "../services/search";

// export default function LocationInput({ value, onChange, placeholder }) {
//   const [results, setResults] = useState("");

//   useEffect(() => {
//     const delay = setTimeout(async () => {
//       if (value.length < 3) return;

//       try {
//         const data = await searchPlaces(value);
//         setResults(data);
//       } catch (err) {
//         console.log(err);
//       }
//     }, 500); // 👈 debounce 500ms

//     return () => clearTimeout(delay);
//   }, [value]);

//   return (
//     <div style={{ position: "relative" }}>
//       <input
//         value={value}
//         placeholder={placeholder}
//         onChange={(e) => onChange(e.target.value)}
//       />

//       {results.length > 0 && (
//         <div style={{ position: "absolute", background: "#fff" }}>
//           {results.map((p, i) => (
//             <div
//               key={i}
//               onClick={() => {
//                 onChange(p.name);
//                 setResults([]);
//               }}
//             >
//               {p.name}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import { useEffect, useState, useRef } from "react";
import { searchPlaces } from "../services/search";

export default function LocationInput({ value, onChange, placeholder }) {
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(false);
  const wrapperRef = useRef();

  // 🔥 SEARCH WITH DEBOUNCE
  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (selected) return;

      if (value.length < 3) {
        setResults([]);
        return;
      }

      const data = await searchPlaces(value);
      setResults(data);
    }, 500);

    return () => clearTimeout(timeout);
  }, [value, selected]); // ✅ FIXED dependency

  // 🔥 CLICK OUTSIDE HANDLER
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {
        setResults([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} style={{ position: "relative" }}>
      
      {/* INPUT */}
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          onChange(e.target.value);
          setSelected(false); // unlock search
        }}
        style={{
          width: "300px",
          padding: "8px",
        }}
      />

      {/* DROPDOWN */}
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
            maxHeight: "200px",
            overflowY: "auto",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          }}
        >
          {results.map((place, i) => (
            <div
              key={i}
              onClick={() => {
                onChange(place.name);
                setResults([]);
                setSelected(true);
              }}
              style={{
                padding: "8px",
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