// import axios from "axios";

// export const fetchISSLocation = async () => {
//   // Using HTTPS API
//   const res = await axios.get("https://api.wheretheiss.at/v1/satellites/25544");
//   return {
//     latitude: res.data.latitude,
//     longitude: res.data.longitude,
//     timestamp: Math.floor(Date.now() / 1000), // simulate UNIX timestamp
//   };
// };

export async function fetchISSLocation() {
  const res = await fetch("https://api.wheretheiss.at/v1/satellites/25544");
  const data = await res.json();

  return {
    lat: data.latitude,
    lng: data.longitude,
    timestamp: new Date(data.timestamp * 1000).toISOString(),
  };
}
