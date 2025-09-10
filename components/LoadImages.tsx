"use client";
import Image from "next/image";
import { use, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const LoadImages = ({ dogs }) => {
  const searchParams = useSearchParams();
  const limit = searchParams.get("limit") || "1";
  const page = searchParams.get("page") || 5;
  const [dogData, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(
        `http://localhost:3000/api/fetchDog?limit=${limit}&page=${page}`
      );
      const result = await res.json();
      setData(result);
    }
    fetchData();
  }, [limit, page]); // Refetch when `value` changes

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
