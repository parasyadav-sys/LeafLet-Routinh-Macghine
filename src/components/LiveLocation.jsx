// import { useEffect, useRef } from "react";
// import { useMap } from "react-leaflet";
// import L from "leaflet";

// const userIcon = L.divIcon({
//   html: `
//     <div
//       style="
//         width:20px;
//         height:20px;
//         background:#2196F3;
//         border-radius:50%;
//         border:3px solid white;
//         box-shadow:0 0 10px rgba(0,0,0,.5);
//       "
//     ></div>
//   `,
//   className: "",
//   iconSize: [20, 20],
//   iconAnchor: [10, 10],
// });

// export default function LiveLocation() {
//   const map = useMap();
//   const markerRef = useRef(null);

//   useEffect(() => {
//     if (!navigator.geolocation) {
//       console.log("Geolocation not supported");
//       return;
//     }

//     const watchId = navigator.geolocation.watchPosition(
//       (position) => {
//         const lat = position.coords.latitude;
//         const lng = position.coords.longitude;

//         if (!markerRef.current) {
//           markerRef.current = L.marker([lat, lng], {
//             icon: userIcon,
//           }).addTo(map);

//           markerRef.current.bindPopup(
//             "📍 Your Current Location"
//           );
//         } else {
//           markerRef.current.setLatLng([lat, lng]);
//         }

//         // Keep map centered on user
//         map.flyTo([lat, lng], map.getZoom());
//       },
//       (error) => {
//         console.error(error);
//       },
//       {
//         enableHighAccuracy: true,
//         maximumAge: 0,
//       }
//     );

//     return () => {
//       navigator.geolocation.clearWatch(watchId);
//     };
//   }, [map]);

//   return null;
// }

import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

// const userIcon = L.divIcon({
//   html: `
//     <div
//       style="
//         width:20px;
//         height:20px;
//         background:#2196F3;
//         border-radius:50%;
//         border:3px solid white;
//         box-shadow:0 0 10px rgba(0,0,0,.5);
//       "
//     ></div>
//   `,
//   className: "",
//   iconSize: [20, 20],
//   iconAnchor: [10, 10],
// });

const userIcon = (heading = 0) =>
  L.divIcon({
    html: `
      <div
        style="
          width:24px;
          height:24px;
          background:#DC2626;
          clip-path: polygon(
            50% 0%,
            100% 100%,
            50% 75%,
            0% 100%
          );
          transform: rotate(${heading}deg);
          filter: drop-shadow(0 0 5px rgba(0,0,0,0.5));
        "
      ></div>
    `,
    className: "",
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });
export default function LiveLocation({
  routePoints = [],
}) {
  const map = useMap();
  const markerRef = useRef(null);

  // Stores already reached checkpoints
  const reachedRef = useRef(new Set());

  useEffect(() => {
    if (!navigator.geolocation) {
      console.log("Geolocation not supported");
      return;
    }

    const watchId = 
//     navigator.geolocation.watchPosition(
//       (position) => {
//         // const lat = position.coords.latitude;
//         // const lng = position.coords.longitude;
//         const lat = position.coords.latitude;
//         const lng = position.coords.longitude;
//         const heading = position.coords.heading || 0;

//         // Create marker first time
//         if (!markerRef.current) {
//           markerRef.current = L.marker(
//             [lat, lng],
//             {
//               icon: userIcon,
//             }
//           ).addTo(map);

//           markerRef.current.bindPopup(
//             "📍 Your Current Location"
//           );
//         } else {
//           markerRef.current.setLatLng([
//             lat,
//             lng,
//           ]);
//             markerRef.current.setIcon(
//     createUserIcon(heading)
//   );
//         }

//         // Check checkpoint distance
//         routePoints.forEach(
//           (point, index) => {
//             const distance =
//               map.distance(
//                 [lat, lng],
//                 [point.lat, point.lng]
//               );

//             // Within 100 meters
//             if (
//               distance < 100 &&
//               !reachedRef.current.has(
//                 index
//               )
//             ) {
//               reachedRef.current.add(index);

//               console.log(
//                 `✅ Reached checkpoint ${
//                   index + 1
//                 }: ${point.name}`
//               );

//               alert(
//                 `Reached checkpoint ${
//                   index + 1
//                 }: ${point.name}`
//               );
//             }
//           }
//         );

//         // Follow user
//         map.flyTo(
//           [lat, lng],
//           map.getZoom()
//         );
//       },
//       (error) => {
//         console.error(error);
//       },
//       {
//         enableHighAccuracy: true,
//         maximumAge: 0,
//         timeout: 10000,
//       }
//     );

    navigator.geolocation.watchPosition(
  (position) => {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;
    const heading =
      position.coords.heading || 0;

    if (!markerRef.current) {
      markerRef.current = L.marker(
        [lat, lng],
        {
          icon: userIcon(
            heading
          ),
        }
      ).addTo(map);
    } else {
      markerRef.current.setLatLng([
        lat,
        lng,
      ]);

      markerRef.current.setIcon(
        userIcon(heading)
      );
    }
  }
);
    return () => {
      navigator.geolocation.clearWatch(
        watchId
      );
    };
  }, [map, routePoints]);

  return null;
}