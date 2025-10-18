import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import "../css/ConstructorPage.css";

export default function ConstructorPage() {
  const [constructors, setConstructors] = useState([]);
  const [constructorData, setConstructorData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Load constructors.csv
  useEffect(() => {
    fetch("/Data/constructors.csv")
      .then((res) => res.text())
      .then((csv) => {
        const parsed = Papa.parse(csv, { header: true });
        setConstructors(parsed.data.filter((row) => row && row.name));
      })
      .catch((err) => console.error("Error loading constructors.csv:", err));
  }, []);

  // === Wikipedia Fallback Helper ===
  async function fetchWikipediaSummary(baseName) {
    // Override map for teams with odd Wikipedia names
    const wikiOverrides = {
      "Brawn": "Brawn_GP",
      "Jordan": "Jordan_Grand_Prix",
      "BAR": "British_American_Racing",
      "Lotus": "Team_Lotus",
      "Red Bull": "Red_Bull_Racing",
      "Toro Rosso": "Scuderia_Toro_Rosso",
      "AlphaTauri": "Scuderia_AlphaTauri",
      "Renault": "Renault_in_Formula_One",
      "Benetton": "Benetton_Formula",
      "Toyota": "Toyota_Racing_(Formula_One_team)",
      "Alfa Romeo": "Alfa_Romeo_in_Formula_One",
      "Jaguar": "Jaguar_Racing",
      "Haas": "Haas_F1_Team",
      "Sauber": "Sauber_Motorsport",
      "Williams": "Williams_Grand_Prix_Engineering",
      "McLaren": "McLaren",
      "Ferrari": "Scuderia_Ferrari",
      "Force India": "Force_India",
      "Racing Point": "Racing_Point_F1_Team",
      "Manor Marussia": "Manor_Marussia_F1_Team",
      "Caterham": "Caterham_F1_Team",
      "Marussia": "Marussia_F1_Team",
      "Alpine F1 Team": "Alpine_F1_Team",
      "RB F1 Team": "Racing_Bulls",
    };

    const name = wikiOverrides[baseName] || baseName.replace(/\s+/g, "_");

    const variants = [
      name,
      `${name}_F1_Team`,
      `${name}_Formula_One_Team`,
      `${name}_Grand_Prix`,
      `${name}_Racing`,
      `${name}_Racing_Team`,
      `${name}_in_Formula_One`,
      `${name}_Team`,
    ];

    for (const title of variants) {
      try {
        const res = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${title}`
        );
        if (res.ok) {
          const info = await res.json();
          // Make sure it's an F1-related article
          if (
            info.extract &&
            !info.extract.startsWith("may refer to") &&
            !info.extract.startsWith("is a country")
          ) {
            return info;
          }
        }
      } catch {
        continue;
      }
    }
    return null;
  }

  // === Fetch Wikipedia info for all constructors ===
  useEffect(() => {
    async function fetchImages() {
      const data = await Promise.all(
        constructors
          .filter((c) => c.name)
          .map(async (constructor) => {
            const fullName = constructor.name.trim();
            try {
              const info = await fetchWikipediaSummary(fullName);
              return {
                name: fullName,
                country: constructor.nationality || "Unknown",
                image: info?.thumbnail?.source || "",
                bio: info?.extract || "No description available.",
              };
            } catch (err) {
              console.error("Error fetching data for:", fullName, err);
              return {
                name: fullName,
                country: constructor.nationality || "Unknown",
                image: "",
                bio: "Error loading data.",
              };
            }
          })
      );

      setConstructorData(data.filter(Boolean));
      setLoading(false);
    }

    if (constructors.length > 0) fetchImages();
  }, [constructors]);

  // === Search Filter ===
  const filteredConstructors = constructorData.filter((d) =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // === Render ===
  return (
    <div className="constructor-page">
      <h1 className="constructor-title">Formula 1 Constructors</h1>

      <input
        type="text"
        placeholder="Search for a constructor..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="constructor-search"
      />

      {loading ? (
        <p style={{ marginTop: "2rem", color: "#ccc" }}>Loading constructor data...</p>
      ) : (
        <div className="constructor-grid">
          {filteredConstructors.map((d, i) => (
            <div key={i} className="constructor-card">
              {d.image && <img src={d.image} alt={d.name} />}
              <h2>{d.name}</h2>
              <p className="constructor-country">{d.country}</p>
              <p className="constructor-bio">{d.bio}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
