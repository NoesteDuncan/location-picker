"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

interface DogData {
  message: string[];
}

const LoadImages = ({ limit, page }: { limit: number, page: number }) => {
  const [dogData, setData] = useState<DogData | null>(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(
        `http://localhost:3000/api/fetchDog?limit=${limit}&page=${page}`
      );
      const result = await res.json();
      setData(result);
    }
    fetchData();
  }, [limit, page]); // Refetch when `limit` or `page` changes

  console.log(dogData, "dogData");

  return (
    <>
      <div className="marquee flex">
          {Array.isArray(dogData?.message) &&
            dogData?.message.map((dog, index) => (
              <div key={index}>
                <Image
                  src={dog}
                  className="marquee-content"
                  alt="Its a dogs world"
                  width={"250"}
                  height={"100"}
                  unoptimized
                />
              </div>
            ))}
      </div>
      {/* Inline styles for marquee */}
      <style jsx>{`
        .marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
          box-sizing: border-box;
        }

        .marquee-content {
          display: inline-block;
          animation: marquee 15s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </>
  );
};

export default LoadImages;
