'use client';
// components/Slider.tsx
import { useState } from "react";
import React from "react";

const Slider = ({ name, value, onValueChange }: { name: string, value: number, onValueChange: (value: number) => void }) => {

  // Handle the change event
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value, 10);
    onValueChange(newValue);
  };

  return (
    <div className="slider-container">
      <label htmlFor={`slider-${name}`} className="slider-label">
        Slide from 1 to 10 to adjust the {name} parameter
      </label>
      <input
        id={`slider-${name}`}
        type="range"
        min="1"
        max="10"
        value={value}
        onChange={handleChange}
        className="slider"
      />
      <div className="slider-value">
        <span>Value: {value}</span>
      </div>

      <style jsx>{`
        .slider-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 20px;
        }

        .slider {
          width: 300px;
          margin: 10px 0;
        }

        .slider-label {
          font-size: 16px;
          font-weight: bold;
        }

        .slider-value {
          font-size: 18px;
        }
      `}</style>
    </div>
  );
};

export default Slider;
