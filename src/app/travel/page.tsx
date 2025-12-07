"use client";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.css";
import { useEffect, useRef, useState } from "react";


mapboxgl.accessToken =
  "pk.eyJ1IjoibmF2YW5paGsiLCJhIjoiY204MDIzOGxkMDZvZTJqczU2aGp5d3hneSJ9.i8pFygCwbKS6zYBv2_5ZCQ";

export default function MapBox() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const [userLocation, setUserLocation] = useState<{
    lng: number;
    lat: number;
  } | null>(null);

  const markerEnabledRef = useRef(false);
  const markerAssignEnabledRef = useRef(false);

  const geocoderContainerRef = useRef<any>(null);

  const setMarkerLocationRef = useRef<any>({});

  const directionsRef = useRef<any>(null);


  useEffect(() => {
    if (map.current || !mapContainer.current) return;
    const MapboxDirections = require("@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions");

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/navanihk/cm89q8a4k00es01safi2zeeju",
      center: [80.2707, 13.0827],
      zoom:12,
      attributionControl: false,
      logoPosition: "bottom-right", // Set this to an invalid position to hide it
    });
    // Add geolocation controal
    const geolocateControl = new mapboxgl.GeolocateControl({
      positionOptions: { enableHighAccuracy: true },
      trackUserLocation: true,

      showUserHeading: true,
    });
    map.current.addControl(geolocateControl, "bottom-right");
    const directions = new MapboxDirections({
      accessToken: mapboxgl.accessToken,
      unit: "metric",
      profile: "mapbox/driving",
      alternatives: true,
      congestion: true,
      routePadding: 50,
      // voice_instructions:true,
      // instructions: false,
      steps: true,
      interactive: false,
    });

    directionsRef.current = directions;

    map.current.addControl(directions, "bottom-left");
    geolocateControl.on("geolocate", (e: any) => {
      const lng = e.coords.longitude;
      const lat = e.coords.latitude;

      setUserLocation({ lng, lat });
      
      // Set the start location as current location
      if (directionsRef.current) {
        directionsRef.current.setOrigin([lng, lat]);
      }
    });
    const geocoder = new MapboxGeocoder({
      accessToken: mapboxgl.accessToken || "",
      mapboxgl: mapboxgl as any,
    });

    if (geocoderContainerRef.current) {
      geocoderContainerRef.current.appendChild(geocoder.onAdd(map.current));
    }
    // Also check regularly for position updates (every 10 seconds)

    // Add markers with popups

    map.current.on("click", (e: any) => {
      console.log(`Latitude: ${e.lngLat.lat}, Longitude: ${e.lngLat.lng}`);
      console.log("Marker enabled:", markerAssignEnabledRef.current);
      setMarkerLocationRef.current = { lng: e.lngLat.lng, lat: e.lngLat.lat };
      if (markerAssignEnabledRef.current && map.current) {
        // Create a new marker at the clicked location
        // new mapboxgl.Marker()
        //   .setLngLat([e.lngLat.lng, e.lngLat.lat])
        //   .setPopup(
        //     new mapboxgl.Popup().setHTML(
        //       `<h3>Custom Marker</h3><p>Lat: ${e.lngLat.lat.toFixed(
        //         6
        //       )}, Lng: ${e.lngLat.lng.toFixed(6)}</p>`
        //     )
        //   )
        //   .addTo(map.current);
       
        // Update state
        // const fetchBackend=async ()=>{
        //     console.log('Fetch')
        //     await postRequest("/apifcc/crime/create", { crimeTypeId: 1, description: "testing1", lat: e.lngLat.lat, long: e.lngLat.lng, location: "karur" }, { Authorization: `Bearer ${token}` })
        // }
        // fetchBackend();

        // alert("Marker")
        // Reset marker flag after placing marker
        // setMarker(false);
        markerEnabledRef.current = false;
      }
      if (markerEnabledRef.current && map.current) {
        
        console.log("test");
        // Update state

     
        markerEnabledRef.current = false;
      }
    });

    map.current.on("load", () => {
      if (!map.current) return;
    


    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

 

  return (
    <div className="relative  w-full h-screen  ">
      {/* <div ref={geocoderContainerRef} className=""></div> */}
      
      <div ref={mapContainer} style={{ height: "100vh" }} />
   
    </div>
    // Updated container and header
  );
}