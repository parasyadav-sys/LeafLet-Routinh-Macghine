// import { MapContainer, TileLayer } from "react-leaflet";
// import RoutingMachine from "./RoutingMachine";

// export default function MissionMap({ routePoints }) {
//   return (
//     <MapContainer
//       center={[28.6139, 77.209]}
//       zoom={8}
//       style={{
//         height: "600px",
//         width: "100%",
//       }}
//     >
//       <TileLayer
//         attribution="© OpenStreetMap"
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//       />

//       <RoutingMachine routePoints={routePoints} />
//     </MapContainer>
//   );
// }

// // import { MapContainer, TileLayer } from "react-leaflet";

// // export default function MissionMap() {
// //   return (
// //     <MapContainer
// //       center={[28.6139, 77.209]}
// //       zoom={8}
// //       style={{
// //         height: "600px",
// //         width: "100%",
// //       }}
// //     >
// //       <TileLayer
// //         attribution="© OpenStreetMap"
// //         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
// //       />
// //     </MapContainer>
// //   );
// // //   return <h1>Mission Map Loaded</h1>;
// // }

// import { MapContainer, TileLayer } from "react-leaflet";
// import RoutingMachine from "./RoutingMachine";
// import { useRef } from "react";

// export default function MissionMap({ routePoints }) {
//   const mapRef = useRef();

//   const handleFullscreen = () => {
//     if (mapRef.current.requestFullscreen) {
//       mapRef.current.requestFullscreen();
//     }
//   };

//   return (
//     <div
//       ref={mapRef}
//       style={{
//         height: "100%",
//         width: "100%",
//         position: "relative",
//       }}
//     >
//       <button
//         onClick={handleFullscreen}
//         style={{
//           position: "absolute",
//           top: "10px",
//           right: "10px",
//           zIndex: 1000,
//           background: "#000",
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           padding: "8px 12px",
//           cursor: "pointer",
//         }}
//       >
//         ⛶ Full Screen
//       </button>

//       <MapContainer
//         center={[28.6139, 77.209]}
//         zoom={8}
//         style={{
//           height: "100%",
//           width: "100%",
//         }}
//       >
//         <TileLayer
//           attribution="© OpenStreetMap"
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         <RoutingMachine routePoints={routePoints} />
//       </MapContainer>
//     </div>
//   );
// }


// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
// } from "react-leaflet";
// import RoutingMachine from "./RoutingMachine";
// import { useRef } from "react";
// import L from "leaflet";
// import LiveLocation from "./LiveLocation";
// import MapSearch from "./MapSearch";
// import MapClickHandler from "./MapClickHandler";
// // import MapClickHandler from "./MapClickHandler";
// import { reverseGeocode } from "../services/reverseGeocode";
// // Create numbered marker
// const createNumberIcon = (number) => {
//   return L.divIcon({
//     html: `
//       <div
//         style="
//           background:#ff5722;
//           color:white;
//           width:32px;
//           height:32px;
//           border-radius:50%;
//           display:flex;
//           align-items:center;
//           justify-content:center;
//           font-weight:bold;
//           border:2px solid white;
//           box-shadow:0 0 5px rgba(0,0,0,.4);
//         "
//       >
//         ${number}
//       </div>
//     `,
//     className: "",
//     iconSize: [32, 32],
//     iconAnchor: [16, 16],
//   });
// };



// export default function MissionMap({ routePoints }) {
//   const mapRef = useRef();

//   const handleFullscreen = () => {
//     if (mapRef.current?.requestFullscreen) {
//       mapRef.current.requestFullscreen();
//     }
//   };

// const handleMapClick = async ({
//   lat,
//   lng,
// }) => {
//   const place =
//     await reverseGeocode(lat, lng);

//   setLocations((prev) => [
//     ...prev,
//     place,
//   ]);
// };

//   return (
//     <div
//       ref={mapRef}
//       style={{
//         height: "100%",
//         width: "100%",
//         position: "relative",
//       }}
//     >
//       <button
//         onClick={handleFullscreen}
//         style={{
//           position: "absolute",
//           top: "10px",
//           right: "10px",
//           zIndex: 1000,
//           background: "#000",
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           padding: "8px 12px",
//           cursor: "pointer",
//         }}
//       >
//         ⛶ Full Screen
//       </button>

//       <MapContainer
//         center={[28.6139, 77.209]}
//         zoom={8}
//         style={{
//           height: "100%",
//           width: "100%",
//         }}
//       >
//         <TileLayer
//           attribution="© OpenStreetMap"
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {/* Numbered markers */}
//         {routePoints.map((point, index) => (
//           <Marker
//             key={index}
//             position={[point.lat, point.lng]}
//             icon={createNumberIcon(index + 1)}
//           >
//             <Popup>
//               <strong>{point.name}</strong>
//               <br />
//               Step {index + 1}
//             </Popup>
//           </Marker>
//         ))}

//         {/* Route */}
//         {routePoints.length >= 2 && (
//           <RoutingMachine routePoints={routePoints} />
//         )}
//         <LiveLocation routePoints={routePoints} />
//         <MapSearch />
//         <MapClickHandler onMapClick={handleMapClick}
//     /><MapClickHandler />
//       </MapContainer>
//     </div>
//   );
// }


// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
// } from "react-leaflet";
// import { useRef } from "react";
// import L from "leaflet";

// import RoutingMachine from "./RoutingMachine";
// import LiveLocation from "./LiveLocation";
// import MapSearch from "./MapSearch";
// import MapClickHandler from "./MapClickHandler";

// import { reverseGeocode } from "../services/reverseGeocode";

// const createNumberIcon = (number) => {
//   return L.divIcon({
//     html: `
//       <div
//         style="
//           background:#ff5722;
//           color:white;
//           width:32px;
//           height:32px;
//           border-radius:50%;
//           display:flex;
//           align-items:center;
//           justify-content:center;
//           font-weight:bold;
//           border:2px solid white;
//           box-shadow:0 0 5px rgba(0,0,0,.4);
//         "
//       >
//         ${number}
//       </div>
//     `,
//     className: "",
//     iconSize: [32, 32],
//     iconAnchor: [16, 16],
//   });
// };

// export default function MissionMap({
//   locations,
//   setLocations,
//   routePoints,
//    ignoreMapClick,
//   setIgnoreMapClick,
// }) {
//   const mapRef = useRef();

//   const handleFullscreen = () => {
//     if (mapRef.current?.requestFullscreen) {
//       mapRef.current.requestFullscreen();
//     }
//   };

// //   const handleMapClick = async ({
// //     lat,
// //     lng,
// //   }) => {
// //     try {
// //       const place =
// //         await reverseGeocode(
// //           lat,
// //           lng
// //         );

// //       setLocations((prev) => [
// //         ...prev,
// //         {
// //           id: Date.now(),
// //           name: place.name,
// //           lat,
// //           lng,
// //         },
// //       ]);
// //     } catch (err) {
// //       console.log(err);
// //     }
// //   };

//     const handleMapClick = async ({
//   lat,
//   lng,
// }) => {
//   if (ignoreMapClick) {
//     setIgnoreMapClick(false);
//     return;
//   }

//   const place =
//     await reverseGeocode(lat, lng);

//   setLocations((prev) => [
//     ...prev,
//     place,
//   ]);
// };
//   return (
//     <div
//       ref={mapRef}
//       style={{
//         height: "100%",
//         width: "100%",
//         position: "relative",
//       }}
//     >
//       <button
//         onClick={handleFullscreen}
//         style={{
//           position: "absolute",
//           top: 10,
//           right: 10,
//           zIndex: 3000,
//           background: "#000",
//           color: "#fff",
//           border: "none",
//           borderRadius: 5,
//           padding: "8px 12px",
//           cursor: "pointer",
//         }}
//       >
//         ⛶ Full Screen
//       </button>

//       <MapContainer
//         center={[28.6139, 77.209]}
//         zoom={8}
//         style={{
//           height: "100%",
//           width: "100%",
//         }}
//       >
//         <TileLayer
//           attribution="© OpenStreetMap"
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {/* Search Box */}
//         {/* <MapSearch /> */}

//         {/* Click Map */}
//         <MapClickHandler
//           onMapClick={
//             handleMapClick
//           }
//         />

//         {/* Live User */}
//         <LiveLocation
//           routePoints={
//             routePoints
//           }
//         />

//         {/* Location Markers */}
//         {locations.map(
//           (
//             location,
//             index
//           ) => (
//             <Marker
//               key={location.id}
//               position={[
//                 location.lat,
//                 location.lng,
//               ]}
//               icon={createNumberIcon(
//                 index + 1
//               )}
//             >
//               <Popup>
//                 <strong>
//                   {
//                     location.name
//                   }
//                 </strong>

//                 <br />

//                 Stop #
//                 {index + 1}
//               </Popup>
//             </Marker>
//           )
//         )}

//         {/* Route */}
//         {routePoints.length >=
//           2 && (
//           <RoutingMachine
//             routePoints={
//               routePoints
//             }
//           />
//         )}
//       </MapContainer>
//     </div>
//   );
// }

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import { useRef, useEffect } from "react";
import L from "leaflet";

import RoutingMachine from "./RoutingMachine";
import LiveLocation from "./LiveLocation";
import MapClickHandler from "./MapClickHandler";

import { reverseGeocode } from "../services/reverseGeocode";
// function FixMapSize({ deps = [] }) {
//   const map = useMap();

//   useEffect(() => {
//     const t1 = setTimeout(() => {
//       map.invalidateSize();
//     }, 100);

//     const t2 = setTimeout(() => {
//       map.invalidateSize();
//     }, 500);

//     return () => {
//       clearTimeout(t1);
//       clearTimeout(t2);
//     };
//   }, [map, ...deps]);

//   return null;
// }
const createNumberIcon = (number) => {
  return L.divIcon({
    html: `
      <div
        style="
          background:#ff5722;
          color:white;
          width:32px;
          height:32px;
          border-radius:50%;
          display:flex;
          align-items:center;
          justify-content:center;
          font-weight:bold;
          border:2px solid white;
          box-shadow:0 0 5px rgba(0,0,0,.4);
        "
      >
        ${number}
      </div>
    `,
    className: "",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

function FlyToLocation({
  searchedLocation,
}) {
  const map = useMap();

  useEffect(() => {
    if (!searchedLocation) return;

    map.flyTo(
      [
        searchedLocation.lat,
        searchedLocation.lng,
      ],
      16
    );
  }, [searchedLocation, map]);

  return null;
}

export default function MissionMap({
  locations,
  setLocations,
  routePoints,
  searchedLocation,
}) {
  const mapRef = useRef();

  const handleFullscreen = () => {
    if (mapRef.current?.requestFullscreen) {
      mapRef.current.requestFullscreen();
    }
  };

  const handleMapClick = async ({
    lat,
    lng,
  }) => {
    try {
      const place =
        await reverseGeocode(
          lat,
          lng
        );

      setLocations((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: place.name,
          lat,
          lng,
        },
      ]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      ref={mapRef}
      style={{
        height: "100%",
        width: "100%",
        position: "relative",
      }}
    >
      <button
        onClick={handleFullscreen}
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          zIndex: 3000,
          background: "#000",
          color: "#fff",
          border: "none",
          borderRadius: 5,
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        ⛶ Full Screen
      </button>

      <MapContainer
        center={[28.6139, 77.209]}
        zoom={8}
        style={{
          height: "100%",
          width: "100%",
        }}

      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FlyToLocation
          searchedLocation={
            searchedLocation
          }
        />

        <MapClickHandler
          onMapClick={
            handleMapClick
          }
        />

        <LiveLocation
          routePoints={
            routePoints
          }
        />

        {locations.map(
          (
            location,
            index
          ) => (
            <Marker
              key={location.id}
              position={[
                location.lat,
                location.lng,
              ]}
              icon={createNumberIcon(
                index + 1
              )}
            >
              <Popup>
                <strong>
                  {location.name}
                </strong>
                <br />
                Stop #
                {index + 1}
              </Popup>
            </Marker>
          )
        )}

        {routePoints.length >=
          2 && (
          <RoutingMachine
            routePoints={
              routePoints
            }
          />
        )}
         {/* <FixMapSize deps={[locations, routePoints]} /> */}
      </MapContainer>
    </div>
  );
}