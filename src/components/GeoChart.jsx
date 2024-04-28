import React, { useRef, useEffect, useState } from "react";
import { select, geoPath, geoMercator, min, max, scaleLinear } from "d3";
import useResizeObserver from "./useResizeObserver";

/**
 * Component that renders a map of Germany.
 */

function GeoChart({ data, attackData }) {
  const svgRef = useRef();
  const wrapperRef = useRef();
  const dimensions = useResizeObserver(wrapperRef);
  const [selectedCountry, setSelectedCountry] = useState(null);

  // Create an object to store the count of attacks per country
  const attackCounts = {};

  // Iterate through the attack data and count the attacks for each country
  attackData.forEach(attack => {
    const country = attack.country;
    attackCounts[country] = (attackCounts[country] || 0) + 1;
  });

  // Get the maximum number of attacks
  const maxAttacks = max(Object.values(attackCounts));

  // Create a color scale based on the number of attacks
  const colorScale = scaleLinear()
    .domain([0, maxAttacks])
    .range(["#ccc", "blue"]);

  // will be called initially and on every data change
  useEffect(() => {
    const svg = select(svgRef.current);

    // use resized dimensions
    // but fall back to getBoundingClientRect, if no dimensions yet.
    const { width, height } =
      dimensions || wrapperRef.current.getBoundingClientRect();

    // projects geo-coordinates on a 2D plane
    const projection = geoMercator()
      .fitSize([width, height], selectedCountry || data)
      .precision(100);

    // takes geojson data,
    // transforms that into the d attribute of a path element
    const pathGenerator = geoPath().projection(projection);

    // render each country
    svg
      .selectAll(".country")
      .data(data.features)
      .join("path")
      .on("click", (event, feature) => {
        setSelectedCountry(selectedCountry === feature ? null : feature);
      })
      .attr("class", "country")
      .transition()
      .attr("fill", feature => {
        const country = feature.properties.formal_en;
        const attacks = attackCounts[country] || 0;
        console.log(country, attacks);
        return colorScale(attacks);
      })
      .attr("d", feature => pathGenerator(feature));

    // render text
    svg
      .selectAll(".label")
      .data([selectedCountry])
      .join("text")
      .attr("class", "label")
      .text(
        feature =>
          feature &&
          feature.properties.formal_en +
            ": " +
            (attackCounts[feature.properties.formal_en] || 0).toLocaleString() +
            " attacks"
      )
      .attr("x", 10)
      .attr("y", 25)
      .attr("fill", "lightblue");
  }, [data, dimensions, attackCounts, selectedCountry]);

  return (
    <div ref={wrapperRef} style={{ marginBottom: "2rem" }}>
      <svg ref={svgRef}></svg>
    </div>
  );
}

export default GeoChart;
