"use client";

import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function StatsSummary() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const chart = new Chart(canvas, {
      type: "pie",
      data: {
        labels: [
          "Votos totales",
          "Promedio general",
          "Profesor mejor puntuado",
          "Profesor más votado",
        ],
        datasets: [
          {
            label: "Estadísticas",
            data: [5, 9, 4, 3],
            borderWidth: 1,
          },
        ],
      },
    });

    return () => chart.destroy();
  }, []);

  return (
    <section className="body" aria-label="Estadísticas">
      <canvas ref={canvasRef} />
    </section>
  );
}
