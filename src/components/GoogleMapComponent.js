// npm install @react-google-maps/api
import React from 'react';
import { GoogleMap, useLoadScript, Data } from '@react-google-maps/api';
import data from '../data/AttackData.json'; 

const containerStyle = {
  width: '100vw',
  height: '100vh'
};

const center = {
  lat: 0,
  lng: 0
};

const options = {
  styles: [{ featureType: "all", elementType: "labels", stylers: [{ visibility: "off" }] }]
};

function GoogleMapComponent() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyA-JoXNX17LLte9-_I72FjVcgoE_cWAlxc" // API key
  });

  const handleLoad = map => {
    fetch('AttackData.geojson') // when we get a GeoJson file
      .then(response => response.json())
      .then(data => {
        map.data.addGeoJson(data);

        map.data.setStyle(feature => {
          const country = feature.getProperty('name');
          const attacks = attackData.reduce((acc, item) => {
            if (item.country === country) {
              acc += 1;
            }
            return acc;
          }, 0);

          return {
            fillColor: getColorForAttacks(attacks),
            strokeWeight: 1,
            fillOpacity: 0.75
          };
        });
      });
  };

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={2}
      options={options}
      onLoad={handleLoad}
    />
  );
}

function getColorForAttacks(attacks) {
    if (attacks > 1000) {
      return '#8B0000'; // Dark red 
    } else if (attacks > 500) {
      return '#B22222'; // Firebrick
    } else if (attacks > 200) {
      return '#DC143C'; // Crimson
    } else if (attacks > 100) {
      return '#FF0000'; // Red
    } else if (attacks > 50) {
      return '#FF6347'; // Tomato
    } else if (attacks > 20) {
      return '#FF7F7F'; // Light Coral
    } else if (attacks > 10) {
      return '#FFB6C1'; // Light pink
    } else if (attacks > 5) {
      return '#FFDAB9'; // Peach Puff
    } else if (attacks > 2) {
      return '#FFE4E1'; // Misty Rose
    } else {
      return '#FFFFFF'; // White 
    }
  }

export default GoogleMapComponent;
