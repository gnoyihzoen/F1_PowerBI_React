import React, { useEffect, useState } from "react";
import Papa from "papaparse"; 
import "../css/DriverPage.css";

export default function DriverPage() {
  const [drivers, setDrivers] = useState([]);
  const [driverData, setDriverData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Load drivers.csv
  useEffect(() => {
    fetch("/Data/drivers.csv")
      .then((res) => res.text())
      .then((csv) => {
        const parsed = Papa.parse(csv, { header: true });
        setDrivers(parsed.data);
      })
      .catch((err) => console.error("Error loading drivers.csv:", err));
  }, []);

  // Fetch images from Wikipedia
    useEffect(() => {
    async function fetchImages() {
        const data = await Promise.all(
        drivers
            // Only process valid rows with both names
            .filter((driver) => driver.forename && driver.surname)
            .map(async (driver) => {
            const fullName = `${driver.forename} ${driver.surname}`.trim();
            const wikiName = fullName.replace(/\s+/g, "_");

            try {
                const res = await fetch(
                    `https://en.wikipedia.org/api/rest_v1/page/summary/${wikiName}`
                );

                if (!res.ok) {
                    // Try fallback with "(racing_driver)" for motorsport drivers
                    const altRes = await fetch(
                    `https://en.wikipedia.org/api/rest_v1/page/summary/${wikiName}_(racing_driver)`
                    );
                    const altInfo = await altRes.json();

                    if (!altRes.ok) throw new Error("Wikipedia page not found");
                    return {
                    name: fullName,
                    country: driver.nationality || "Unknown",
                    team: driver.team || "Unknown",
                    image: altInfo?.thumbnail?.source || "",
                    bio: altInfo?.extract || "No description available.",
                    };
                }

                const info = await res.json();
                return {
                    name: fullName,
                    country: driver.nationality || "Unknown",
                    team: driver.team || "Unknown",
                    image: info?.thumbnail?.source || "",
                    bio: info?.extract || "No description available.",
                };
                } catch (err) {
                console.error("Error fetching Wikipedia data for", wikiName, err);
                return {
                    name: fullName,
                    country: driver.nationality || "Unknown",
                    team: driver.team || "Unknown",
                    image: "",
                    bio: "Error loading data.",
                };
                }

            })
        );

        setDriverData(data.filter(Boolean));
        setLoading(false);
    }

    if (drivers.length > 0) fetchImages();
    }, [drivers]);

    // Filter drivers based on search input
    const filteredDrivers = driverData.filter((d) =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="driver-page">
      <h1 className="driver-title">Formula 1 Drivers</h1>
        <input
        type="text"
        placeholder="Search for a driver..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="driver-search"
        />
      {loading ? (
        <p style={{ marginTop: "2rem", color: "#ccc" }}>Loading drivers data...</p>
      ) : (
        <div className="driver-grid">
          {filteredDrivers.map((d, i) => (
            <div key={i} className="driver-card">
              {d.image && <img src={d.image} alt={d.name} />}
              <h2>{d.name}</h2>
              <p className="driver-country">{d.country}</p>
              <p className="driver-bio">{d.bio}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
