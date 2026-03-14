"use client";

import { useState } from "react";

export default function MeditationPage() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-teal-100 p-10">

      <h1 className="text-4xl font-bold text-blue-900 mb-4">
        🧘 Meditation Center
      </h1>

      <p className="text-gray-700 mb-6 text-center max-w-xl">
        Take a few minutes to relax your mind. Meditation can reduce stress,
        improve focus, and enhance your mental wellbeing.
      </p>

      {!playing ? (
        <button
          onClick={() => setPlaying(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Start Meditation
        </button>
      ) : (
        <div className="text-center">

          <audio autoPlay loop controls>
            <source src="/meditation.mp3" type="audio/mpeg" />
          </audio>

          <br />

          <button
            onClick={() => setPlaying(false)}
            className="mt-4 bg-red-500 text-white px-5 py-2 rounded"
          >
            Stop Meditation
          </button>

        </div>
      )}

    </div>
  );
}