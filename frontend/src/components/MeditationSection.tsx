"use client";
import { useState } from "react";

export default function MeditationSection() {
  const [playing, setPlaying] = useState(false);

  const startMeditation = () => {
    setPlaying(true);
  };

  const stopMeditation = () => {
    setPlaying(false);
  };

  return (
    <div style={{
      background: "#f3f4f6",
      padding: "30px",
      borderRadius: "10px",
      textAlign: "center",
      marginTop: "20px"
    }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
        🧘 Meditation & Relaxation
      </h2>

      <p style={{ marginTop: "10px", color: "#555" }}>
        Take a short meditation break to calm your mind.
      </p>

      {!playing ? (
        <button
          onClick={startMeditation}
          style={{
            marginTop: "15px",
            padding: "10px 20px",
            background: "#4f46e5",
            color: "white",
            borderRadius: "6px"
          }}
        >
          Start 5 min Meditation
        </button>
      ) : (
        <div>
          <p style={{ marginTop: "15px" }}>Meditation in progress... 🌿</p>

          <audio autoPlay loop controls>
            <source src="/meditation.mp3" type="audio/mpeg" />
          </audio>

          <br />

          <button
            onClick={stopMeditation}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              background: "#ef4444",
              color: "white",
              borderRadius: "6px"
            }}
          >
            Stop Meditation
          </button>
        </div>
      )}
    </div>
  );
}