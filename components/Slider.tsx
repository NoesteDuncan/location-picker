'use client';
// components/Slider.tsx
import { use, useState } from "react";
import { useRouter,useSearchParams  } from "next/navigation";

const Slider = ({name}) => {
  // State to hold the slider value
  const [value, setValue] = useState<number>(1);
  const searchParams = useSearchParams();
  const router = useRouter();

  // Handle the change event
  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);

    // Clone existing parameters
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, newValue); // Update or add the new value

    // Push the updated URL without losing other parameters
    router.push(`?${params.toString()}`, { scroll: false });
};

  return (
    <div className="slider-container">
      <label htmlFor="slider" className="slider-label">
        Slide from 1 to 10 to adjust the {name} parameter
      </label>
      <input
        id="slider"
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
