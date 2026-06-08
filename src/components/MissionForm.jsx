// import { useState } from "react";
// import { getCoordinates } from "../services/geocodeService";
// import LocationInput from "./LocationInput";
// export default function MissionForm({
//   setRoutePoints,
// }) {
//   const [startLocation, setStartLocation] =
//     useState("");

//   const [endLocation, setEndLocation] =
//     useState("");

//   const [checkpoints, setCheckpoints] =
//     useState([{ location: "" }]);

//   const addCheckpoint = () => {
//     setCheckpoints([
//       ...checkpoints,
//       { location: "" },
//     ]);
//   };

//   const insertCheckpoint = (index) => {
//   const updated = [...checkpoints];

//   updated.splice(index + 1, 0, {
//     location: "",
//   });

//   setCheckpoints(updated);
// };

//   const generateRoute = async () => {
//     try {
//       const locations = [
//         startLocation,
//         ...checkpoints.map(
//           (checkpoint) => checkpoint.location
//         ),
//         endLocation,
//       ];

//       const coordinates = await Promise.all(
//         locations.map((location) =>
//           getCoordinates(location)
//         )
//       );

//       setRoutePoints(coordinates);
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <div style={{ marginBottom: "20px" }}>
//       <h2>Create Mission</h2>

//       {/* <input
//         placeholder="Start Location"
//         value={startLocation}
//         onChange={(e) =>
//           setStartLocation(e.target.value)
//         }
//       /> */}
//         <LocationInput
//   placeholder="Start Location"
//   value={startLocation}
//   onChange={setStartLocation}
// />
//       <br />
//       <br />

//       {/* {checkpoints.map((checkpoint, index) => (
//         <div key={index}>
//           <input
//             placeholder={`Checkpoint ${
//               index + 1
//             }`}
//             value={checkpoint.location}
//             onChange={(e) => {
//               const updated = [...checkpoints];

//               updated[index].location =
//                 e.target.value;

//               setCheckpoints(updated);
//             }}
//           />

//           <br />
//           <br />
//         </div>
//       ))} */}

//         {/* {checkpoints.map((checkpoint, index) => (
//   <div key={index}>
//     <LocationInput
//       placeholder={`Checkpoint ${index + 1}`}
//       value={checkpoint.location}
//       onChange={(text) => {
//         const updated = [...checkpoints];
//         updated[index].location = text;
//         setCheckpoints(updated);
//       }}
//     />
//     <br />
//     <br />
//   </div>
// ))} */}

//         {checkpoints.map((checkpoint, index) => (
//   <div key={index}>
//     <LocationInput
//       placeholder={`Checkpoint ${index + 1}`}
//       value={checkpoint.location}
//       onChange={(text) => {
//         const updated = [...checkpoints];
//         updated[index].location = text;
//         setCheckpoints(updated);
//       }}
//     />

//     <button
//       type="button"
//       onClick={() => insertCheckpoint(index)}
//     >
//       + Insert After
//     </button>

//     <br />
//     <br />
//   </div>
// ))}
//       <button onClick={addCheckpoint}>
//         + Add Checkpoint
//       </button>

//       <br />
//       <br />

//       {/* <input
//         placeholder="End Location"
//         value={endLocation}
//         onChange={(e) =>
//           setEndLocation(e.target.value)
//         }
//       /> */}

//     <LocationInput
//   placeholder="End Location"
//   value={endLocation}
//   onChange={setEndLocation}
// />
//       <br />
//       <br />

//       <button onClick={generateRoute}>
//         Generate Route
//       </button>
//     </div>
//   );
// }

// import {
//   DndContext,
//   closestCenter,
// } from "@dnd-kit/core";

// import {
//   arrayMove,
//   SortableContext,
//   verticalListSortingStrategy,
//   useSortable,
// } from "@dnd-kit/sortable";

// import { CSS } from "@dnd-kit/utilities";


// // 👇 ADD THIS HERE
// function SortableItem({ location }) {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//   } = useSortable({
//     id: location.id,
//   });

//   const style = {
//     transform:
//       CSS.Transform.toString(transform),
//     transition,
//     padding: "12px",
//     border: "1px solid #ddd",
//     marginBottom: "10px",
//     cursor: "grab",
//     background: "#fff",
//   };

//   return (
//     <div
//       ref={setNodeRef}
//       style={style}
//       {...attributes}
//       {...listeners}
//     >
//       ☰ {location.name}
//     </div>
//   );
// }


// // 👇 THEN YOUR MAIN COMPONENT
// export default function MissionForm({
//   locations,
//   setLocations,
//   setRoutePoints,
// }) {

//   const handleDragEnd = ({
//     active,
//     over,
//   }) => {
//     if (!over) return;

//     if (active.id !== over.id) {
//       const oldIndex =
//         locations.findIndex(
//           (item) =>
//             item.id === active.id
//         );

//       const newIndex =
//         locations.findIndex(
//           (item) =>
//             item.id === over.id
//         );

//       setLocations(
//         arrayMove(
//           locations,
//           oldIndex,
//           newIndex
//         )
//       );
//     }
//   };

//   return (
//     <>
//       <h2>Mission Locations</h2>

//       <DndContext
//         collisionDetection={closestCenter}
//         onDragEnd={handleDragEnd}
//       >
//         <SortableContext
//           items={locations.map(
//             (l) => l.id
//           )}
//           strategy={
//             verticalListSortingStrategy
//           }
//         >
//           {locations.map((location) => (
//             <SortableItem
//               key={location.id}
//               location={location}
//             />
//           ))}
//         </SortableContext>
//       </DndContext>

//       <button
//         onClick={() =>
//           setRoutePoints(locations)
//         }
//       >
//         Generate Route
//       </button>
//     </>
//   );
// }


// import { useState } from "react";
// import LocationInput from "./LocationInput";
// import { getCoordinates } from "../services/geocodeService";

// // SortableItem function here...

// export default function MissionForm({
//   locations,
//   setLocations,
//   setRoutePoints,
// }) {

//   // Existing state
//   const [newLocation, setNewLocation] = useState("");

//   // Existing functions
//   const handleDragEnd = ({ active, over }) => {
//     // drag logic
//   };

//   // 👇 ADD THIS HERE
//   const handleAddLocation = async () => {
//     if (!newLocation) return;

//     const place = await getCoordinates(
//       newLocation
//     );

//     setLocations([
//       ...locations,
//       {
//         id: Date.now(),
//         name: place.name,
//         lat: place.lat,
//         lng: place.lng,
//       },
//     ]);

//     setNewLocation("");
//   };

//   return (
//     <>
//       <h2>Mission Locations</h2>

//       {/* Drag & Drop List */}

//       {/* 👇 Add these below the sortable list */}
//       <LocationInput
//         placeholder="Search Location"
//         value={newLocation}
//         onChange={setNewLocation}
//       />

//       <br />
//       <br />

//       <button onClick={handleAddLocation}>
//         Add Location
//       </button>

//       <br />
//       <br />

//       <button
//         onClick={() =>
//           setRoutePoints(locations)
//         }
//       >
//         Generate Route
//       </button>
//     </>
//   );
// }

// // working code 
// import { useState } from "react";
// import LocationInput from "./LocationInput";
// import { getCoordinates } from "../services/geocodeService";

// import {
//   DndContext,
//   closestCenter,
// } from "@dnd-kit/core";

// import {
//   arrayMove,
//   SortableContext,
//   verticalListSortingStrategy,
//   useSortable,
// } from "@dnd-kit/sortable";

// import { CSS } from "@dnd-kit/utilities";

// function SortableItem({
//   location,
//   onDelete,
// }) {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//   } = useSortable({
//     id: location.id,
//   });

//   const style = {
//     transform:
//       CSS.Transform.toString(transform),
//     transition,
//     padding: "12px",
//     border: "1px solid #ddd",
//     marginBottom: "10px",
//     background: "#fff",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     borderRadius: "8px",
//   };

//   return (
//     <div
//       ref={setNodeRef}
//       style={style}
//     >
//       <div
//         {...attributes}
//         {...listeners}
//         style={{
//           cursor: "grab",
//           flex: 1,
//         }}
//       >
//         ☰ {location.name}
//       </div>

//       <button
//         onClick={() =>
//           onDelete(location.id)
//         }
//       >
//         ❌
//       </button>
//     </div>
//   );
// }

// export default function MissionForm({
//   locations,
//   setLocations,
//   setRoutePoints,
// }) {
//   const [newLocation, setNewLocation] =
//     useState("");

//   const handleAddLocation =
//     async () => {
//       if (!newLocation) return;

//       try {
//         const place =
//           await getCoordinates(
//             newLocation
//           );

//         setLocations((prev) => [
//           ...prev,
//           {
//             id: Date.now(),
//             name: place.name,
//             lat: place.lat,
//             lng: place.lng,
//           },
//         ]);

//         setNewLocation("");
//       } catch (err) {
//         alert(err.message);
//       }
//     };

//   const handleDelete = (id) => {
//     setLocations((prev) =>
//       prev.filter(
//         (location) =>
//           location.id !== id
//       )
//     );
//   };

//   const handleDragEnd = ({
//     active,
//     over,
//   }) => {
//     if (!over) return;

//     if (active.id !== over.id) {
//       const oldIndex =
//         locations.findIndex(
//           (item) =>
//             item.id === active.id
//         );

//       const newIndex =
//         locations.findIndex(
//           (item) =>
//             item.id === over.id
//         );

//       setLocations(
//         arrayMove(
//           locations,
//           oldIndex,
//           newIndex
//         )
//       );
//     }
//   };

//   return (
//     <>
//       <h2>Mission Locations</h2>

//       <LocationInput
//         placeholder="Search Location"
//         value={newLocation}
//         onChange={setNewLocation}
//       />

//       <br />
//       <br />

//       <button
//         onClick={handleAddLocation}
//       >
//         Add Location
//       </button>

//       <hr />

//       <DndContext
//         collisionDetection={
//           closestCenter
//         }
//         onDragEnd={handleDragEnd}
//       >
//         <SortableContext
//           items={locations.map(
//             (l) => l.id
//           )}
//           strategy={
//             verticalListSortingStrategy
//           }
//         >
//           {locations.map(
//             (location) => (
//               <SortableItem
//                 key={location.id}
//                 location={location}
//                 onDelete={
//                   handleDelete
//                 }
//               />
//             )
//           )}
//         </SortableContext>
//       </DndContext>

//       <br />

//       <button
//         onClick={() =>
//           setRoutePoints(
//             [...locations]
//           )
//         }
//       >
//         Generate Route
//       </button>
//     </>
//   );
// }

import { useState } from "react";
import LocationInput from "./LocationInput";
import { getCoordinates } from "../services/geocodeService";
// import MissionCSS from "./MissionCSS"
import "./MissionCSS.css";
import { createChallenge } from "../services/challengeService";
import { useNavigate } from "react-router-dom";
import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";
import { toast } from "react-toastify";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

/* ---------------- SORTABLE ITEM ---------------- */
function SortableItem({ location, onDelete }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: location.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="list-item">
      <div {...attributes} {...listeners} className="drag-handle">
        ☰ {location.name}
      </div>

      <button className="delete-btn" onClick={() => onDelete(location.id)}>
        ❌
      </button>
    </div>
  );
}

/* ---------------- MAIN FORM ---------------- */
export default function MissionForm({
  locations,
  setLocations,
  setRoutePoints,
  setFormData,  formData, 
}) {
  const [newLocation, setNewLocation] = useState("");

  /* ---------------- ADD LOCATION ---------------- */
  const handleAddLocation = async () => {
    if (!newLocation) return;

    const place = await getCoordinates(newLocation);

    setLocations((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: place.name,
        lat: place.lat,
        lng: place.lng,
      },
    ]);

    setNewLocation("");
  };

  /* ---------------- DELETE ---------------- */
  const handleDelete = (id) => {
    setLocations((prev) => prev.filter((l) => l.id !== id));
  };

  /* ---------------- DRAG DROP ---------------- */
  const handleDragEnd = ({ active, over }) => {
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = locations.findIndex((i) => i.id === active.id);
      const newIndex = locations.findIndex((i) => i.id === over.id);

      setLocations(arrayMove(locations, oldIndex, newIndex));
    }
  };

  /* ---------------- GENERATE ROUTE + AUTO SYNC ---------------- */
//   const handleGenerateRoute = () => {
//     setRoutePoints([...locations]);

//     if (locations.length >= 2 && setFormData) {
//       const start = locations[0];
//       const end = locations[locations.length - 1];

//       setFormData((prev) => ({
//         ...prev,
//         startPoint: start.name,
//         endPoint: end.name,
//         startLatitude: start.lat,
//         startLongitude: start.lng,
//         endLatitude: end.lat,
//         endLongitude: end.lng,
//       }));
//     }
//   };

//     const handleGenerateRoute = async () => {
//   setRoutePoints([...locations]);

//   if (locations.length < 2) {
//     alert("Add at least 2 locations");
//     return;
//   }

//   const start = locations[0];
//   const end = locations[locations.length - 1];

//   setFormData((prev) => ({
//     ...prev,
//     startPoint: start.name,
//     endPoint: end.name,
//     startLatitude: start.lat,
//     startLongitude: start.lng,
//     endLatitude: end.lat,
//     endLongitude: end.lng,
//   }));

//   const payload = {
//     categoryId: 1,
//     challengesName: formData.challengesName,
//     shortDescription: formData.shortDescription,
//     challengeOverview: formData.challengeOverview,

//     thumbnailImage: "",

//     difficultyLevel: "HARD",

//     startDate: formData.startDate,
//     endDate: formData.endDate,

//     startPoint: start.name,
//     endPoint: end.name,

//     startLatitude: start.lat,
//     startLongitude: start.lng,

//     endLatitude: end.lat,
//     endLongitude: end.lng,

//     challengePrice: Number(formData.challengePrice),

//     maxTeamMembers: 10,
//     rewardPoints: 500,

//     isPaid: true,
//     isFeatured: true,

//     routeMode: "walking",

//     milestones: locations.map((m) => ({
//       title: m.name,
//       latitude: m.lat,
//       longitude: m.lng,
//       imageUrl: "",
//     })),
//   };

//   try {
//     const result = await createChallenge(payload);

//     console.log("Mission Created:", result);

//     navigate("/manage-missions");
//   } catch (err) {
//     alert(err?.response?.data?.message || "Something went wrong");
//   }
// };

const navigate = useNavigate();
    const handleGenerateRoute = async () => {
  console.log("🔥 generate clicked");

  setRoutePoints([...locations]);

  if (locations.length < 2) {
    alert("Add at least 2 locations");
    return;
  }

  const start = locations[0];
  const end = locations[locations.length - 1];

//   const payload = {
//     startLatitude: Number(start.lat),
// startLongitude: Number(start.lng),
// endLatitude: Number(end.lat),
// endLongitude: Number(end.lng),

// challengePrice: Number(formData.challengePrice),
// categoryId: Number(1),
// maxTeamMembers: Number(10),
// rewardPoints: Number(500),

//     // categoryId: 1,
//     challengesName: formData.challengesName,
//     shortDescription: formData.shortDescription,
//     challengeOverview: formData.challengeOverview,

//     startDate: formData.startDate,
//     endDate: formData.endDate,

//     startPoint: start.name,
//     endPoint: end.name,

//     // startLatitude: start.lat,
//     // startLongitude: start.lng,
//     // endLatitude: end.lat,
//     // endLongitude: end.lng,

//     // challengePrice: Number(formData.challengePrice),

//     // maxTeamMembers: 10,
//     // rewardPoints: 500,
//     isPaid: true,
//     isFeatured: true,
//     routeMode: "walking",

//     // milestones: locations.map((m) => ({
//     //   title: m.name,
//     //   latitude: m.lat,
//     //   longitude: m.lng,
//     //   imageUrl: "",
//     // })),

//     milestones: locations.map((m, index) => ({
//   title: m.name,
//   latitude: Number(m.lat),
//   longitude: Number(m.lng),
//   imageUrl: "",
//   imageIndex: index,
// }))
//   };

    const payload = {
  categoryId: Number(1),

  challengesName: formData.challengesName,
  shortDescription: formData.shortDescription,
  challengeOverview: formData.challengeOverview,

  difficultyLevel: "HARD",

  startDate: formData.startDate,
  endDate: formData.endDate,

  startPoint: start.name,
  endPoint: end.name,

  startLatitude: Number(start.lat),
  startLongitude: Number(start.lng),
  endLatitude: Number(end.lat),
  endLongitude: Number(end.lng),

  challengePrice: Number(formData.challengePrice),

  maxTeamMembers: 10,
  rewardPoints: 500,

  isPaid: true,
  isFeatured: true,

  routeMode: "walking",

  milestones: locations.map((m, index) => ({
    title: m.name,
    latitude: Number(m.lat),
    longitude: Number(m.lng),
    imageUrl: "",
    imageIndex: index,
  })),
};

  try {
    console.log("📡 sending API...", payload);

    const result = await createChallenge(payload);

    console.log("✅ SUCCESS:", result);
     toast.success("Challenge created successfully!");

    navigate("/");
  } catch (err) {
    console.log("❌ ERROR:", err);
    alert(err?.response?.data?.message || "Something went wrong");
     toast.error(
  err?.response?.data?.message || "Challenge creation failed"
);
  }
};
  return (
    <div className="mission-form-container">

      {/* ---------------- HEADER ---------------- */}
      <h2 className="title">Mission Builder</h2>

      {/* ---------------- FORM SECTION ---------------- */}
      <div className="form-card">
        <h3>Mission Details</h3>

        <input
          className="input"
          placeholder="Mission Title"
          onChange={(e) =>
            setFormData((p) => ({
              ...p,
              challengesName: e.target.value,
            }))
          }
        />

        <textarea
          className="input"
          placeholder="Short Description"
          onChange={(e) =>
            setFormData((p) => ({
              ...p,
              shortDescription: e.target.value,
            }))
          }
        />

        <textarea
          className="input"
          placeholder="Overview"
          onChange={(e) =>
            setFormData((p) => ({
              ...p,
              challengeOverview: e.target.value,
            }))
          }
        />

        <div className="row">
          <input
            className="input half"
            type="date"
            onChange={(e) =>
              setFormData((p) => ({
                ...p,
                startDate: e.target.value,
              }))
            }
          />

          <input
            className="input half"
            type="date"
            onChange={(e) =>
              setFormData((p) => ({
                ...p,
                endDate: e.target.value,
              }))
            }
          />
        </div>

        <input
          className="input"
          type="number"
          placeholder="Price"
          onChange={(e) =>
            setFormData((p) => ({
              ...p,
              challengePrice: e.target.value,
            }))
          }
        />

        {/* AUTO FIELDS */}
        <input className="input" placeholder="Start Point (auto)" readOnly />
        <input className="input" placeholder="End Point (auto)" readOnly />
      </div>

      {/* ---------------- LOCATION SECTION ---------------- */}
      <div className="form-card">
        <h3>Locations</h3>

        <div className="location-input">
          <LocationInput
            placeholder="Search Location"
            value={newLocation}
            onChange={setNewLocation}
          />

          <button className="add-btn" onClick={handleAddLocation}>
            Add
          </button>
        </div>

        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={locations.map((l) => l.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="list">
              {locations.map((location) => (
                <SortableItem
                  key={location.id}
                  location={location}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        <button className="route-btn" onClick={handleGenerateRoute}>
          Generate Route
        </button>
      </div>
    </div>
  );
}