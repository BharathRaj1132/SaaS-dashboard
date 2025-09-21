import React from "react";
import {
  ComposableMap,
  Geographies,
  Geography
} from "react-simple-maps";

const geoUrl =
  "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

export default function WorldMap() {
  return (
    <div className="worldmap-container">
        <h3>Revenue by location</h3>
      <ComposableMap projectionConfig={{ scale: 150 }}>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                style={{
                  default: {
                    fill: "#1e293b",   // dark blue background for countries
                    outline: "none"
                  },
                  hover: {
                    fill: "#3b82f6",   // highlight on hover
                    outline: "none"
                  },
                  pressed: {
                    fill: "#2563eb",
                    outline: "none"
                  }
                }}
              />
            ))
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
}
