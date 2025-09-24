// app/page.tsx
"use client"; // ✅ Ye line add karni zaroori hai for useState

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [inputValue, setInputValue] = useState(0);
  const [outputValue, setOutputValue] = useState(0);

  // Simulate simple neural network forward pass
  const handlePredict = () => {
    const hidden = inputValue * 0.6 + 0.4;
    const output = Math.tanh(hidden);
    setOutputValue(parseFloat(output.toFixed(2)));
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-6 text-center text-blue-600">
        Interactive Deep Learning Example
      </h1>

      <p className="text-lg text-center max-w-xl mb-6">
        Enter a number to see how a simple neural network processes it through hidden layers
        and produces an output.
      </p>

      <div className="mb-6">
        <Image
          src="/deep-learning.png"
          alt="Deep Learning"
          width={500}
          height={300}
          className="rounded-lg shadow-lg"
        />
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md text-center mb-6">
        <h2 className="text-2xl font-semibold mb-4">Neural Network Simulator</h2>
        
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(parseFloat(e.target.value))}
          className="border border-gray-300 rounded px-3 py-2 mb-4 w-full text-center"
          placeholder="Enter a number"
        />

        <button
          onClick={handlePredict}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Predict
        </button>

        <div className="mt-6">
          <div className="flex justify-center items-center mb-2">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center animate-pulse">
              {inputValue}
            </div>
            <div className="mx-4 text-xl font-bold">→</div>
            <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center animate-pulse">
              {parseFloat((inputValue * 0.6 + 0.4).toFixed(2))}
            </div>
            <div className="mx-4 text-xl font-bold">→</div>
            <div className="w-20 h-20 bg-green-200 rounded-full flex items-center justify-center animate-pulse">
              {outputValue}
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Input → Hidden Layer → Output
          </p>
        </div>
      </div>
    </main>
  );
}
