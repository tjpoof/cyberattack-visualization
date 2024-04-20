import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { MatrixController, MatrixElement } from 'chartjs-chart-matrix'; 
import data from '../data/AttackData.json'; 

let myChart = null; 



export function HeatMapComponent() {
  
  /*
  const canvasRef = useRef(null);

  useEffect(() => {
    if (myChart) {
      myChart.destroy(); 
    }

    const ctx = canvasRef.current.getContext('2d');

    
    const attacksPerCountry = data.reduce((acc, { country }) => {
      acc[country] = (acc[country] || 0) + 1;
      return acc;
    }, {});

    const countries = Object.keys(attacksPerCountry);
    const counts = Object.values(attacksPerCountry);
    const maxCount = Math.max(...counts);

   
    myChart = new Chart(ctx, {
      type: 'matrix',
      data: {
        datasets: [{
          label: 'Cyber Attacks',
          data: countries.map((country, index) => ({
            x: index,
            y: 0,
            v: counts[index],
          })),
          backgroundColor: (context) => {
            const value = context.dataset.data[context.dataIndex].v;
            const alpha = value / maxCount; 
            return `rgba(255, 0, 0, ${alpha})`; // More attacks = deeper red
          },
          width: () => 100,
          height: () => 50,
        }],
      },
      options: {
        scales: {
          x: { display: false },
          y: { display: false },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => {
                const countryIndex = context.dataIndex;
                const country = countries[countryIndex];
                const count = counts[countryIndex];
                return `${country}: ${count} attacks`;
              }
            }
          }
        },
      },
    });

    
    return () => {
      if (myChart) {
        myChart.destroy();
      }
    };
  }, []);

  return <canvas ref={canvasRef} />;
  */
};
