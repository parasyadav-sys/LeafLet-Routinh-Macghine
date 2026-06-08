// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
// import { useState } from "react";
// import MissionForm from "./components/MissionForm";
// import MissionMap from "./components/MissionMap";

// function App() {
//   const [routePoints, setRoutePoints] = useState([]);

//   return (
//     <div
//       style={{
//         padding: "20px",
//       }}
//     >
//       <MissionForm setRoutePoints={setRoutePoints} />

//       <MissionMap routePoints={routePoints} />
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";
// import MissionForm from "./components/MissionForm";
// import MissionMap from "./components/MissionMap";

// function App() {
//   // const [routePoints, setRoutePoints] = useState([]);
//   const [routePoints, setRoutePoints] = useState([]);
// const [locations, setLocations] = useState([]);

//   return (
//     <div
//       style={{
//         display: "flex",
//         height: "100vh",
//         width: "100%",
//         padding: "20px",
//         boxSizing: "border-box",
//         gap: "20px",
//       }}
//     >
//       {/* LEFT SIDE FORM */}
//       <div
//         style={{
//           width: "40%",
//           border: "1px solid #ddd",
//           borderRadius: "10px",
//           padding: "20px",
//           overflowY: "auto",
//         }}
//       >
//         <MissionForm setRoutePoints={setRoutePoints} />
//       </div>

//       {/* RIGHT SIDE MAP */}
//       <div
//         style={{
//           width: "60%",
//           border: "1px solid #ddd",
//           borderRadius: "10px",
//           overflow: "hidden",
//         }}
//       >
//         <MissionMap routePoints={routePoints} />
//       </div>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";
// import MissionForm from "./components/MissionForm";
// import MissionMap from "./components/MissionMap";

// function App() {
//   const [locations, setLocations] = useState([]);
//   const [routePoints, setRoutePoints] = useState([]);
//    const [searchedLocation, setSearchedLocation] =
//     useState(null);

//   return (
//     <div
//       style={{
//         display: "flex",
//         height: "100vh",
//         width: "100%",
//         padding: "20px",
//         gap: "20px",
//         boxSizing: "border-box",
//       }}
//     >
//       <div
//         style={{
//           width: "40%",
//           border: "1px solid #ddd",
//           borderRadius: "10px",
//           padding: "20px",
//         }}
//       >
//         <MissionForm
//           locations={locations}
//           setLocations={setLocations}
//           setRoutePoints={setRoutePoints}
//         />
//       </div>

//       <div
//         style={{
//           width: "60%",
//           border: "1px solid #ddd",
//           borderRadius: "10px",
//           overflow: "hidden",
//         }}
//       >
//         <MissionMap
//           locations={locations}
//           setLocations={setLocations}
//           routePoints={routePoints}
//         />
//       </div>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import MissionForm from "./components/MissionForm";
import MissionMap from "./components/MissionMap";
import MapSearch from "./components/MapSearch";
import "leaflet/dist/leaflet.css";
function App() {
  const [locations, setLocations] = useState([]);
  const [routePoints, setRoutePoints] = useState([]);
  const [searchedLocation, setSearchedLocation] =
    useState(null);
  const [formData, setFormData] = useState({
  challengesName: "",
  shortDescription: "",
  challengeOverview: "",
  startDate: "",
  endDate: "",
  challengePrice: "",
  startPoint: "",
  endPoint: "",
});
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100%",
        padding: "20px",
        gap: "20px",
        boxSizing: "border-box",
      }}
    >
      {/* LEFT PANEL */}
      <div
        style={{
          width: "40%",
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "20px", minHeight: 0, 
        }}
      >
        <MissionForm
          locations={locations}
          setLocations={setLocations}
          setRoutePoints={setRoutePoints} setFormData={setFormData}   // ✅ ADD THIS
  formData={formData}   
        />
      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          width: "60%",
          display: "flex",
          flexDirection: "column",
          gap: "10px", minHeight: 0, 
        }}
      >
        {/* Search bar ABOVE map */}
        <MapSearch
          setSearchedLocation={
            setSearchedLocation
          }
        />

        {/* Map */}
        <div
          style={{
            flex: 1,
            border: "1px solid #ddd",
            borderRadius: "10px",
            overflow: "hidden", minHeight: 0, 
          }}
        >
          <MissionMap
            locations={locations}
            setLocations={setLocations}
            routePoints={routePoints}
            searchedLocation={
              searchedLocation
            }
          />
        </div>
      </div>
    </div>
  );
}

export default App;