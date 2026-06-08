import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";

export default function RoutingMachine({ routePoints }) {
  const map = useMap();

  useEffect(() => {
    if (!routePoints.length) return;

    const routingControl = L.Routing.control({
      waypoints: routePoints.map((point) =>
        L.latLng(point.lat, point.lng)
      ),

      routeWhileDragging: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,

      lineOptions: {
        styles: [
          {
            color: "#000",
            weight: 10,
            opacity: 0.3,
          },
          {
            color: "#08ef00",
            weight: 6,
            opacity: 1,
          },
        ],
      },
    }).addTo(map);

    return () => {
      map.removeControl(routingControl);
    };
  }, [map, routePoints]);

  return null;
}