import Image from "next/image";
import Slider from "../components/Slider";
import LoadImages from "../components/LoadImages";

async function getDog() {
  const res = await fetch("http://localhost:3000/api/fetchDog"); // Fetch API
  if (!res.ok) throw new Error("Failed to fetch data");
  return res.json();
}

async function getBreeds() {
  const res = await fetch("http://localhost:3000/api/fetchBreeds?"); // Fetch API
  if (!res.ok) throw new Error("Failed to fetch data");
  return res.json();
}

export default async function Home() {
  // const dogs = await getDog();
  // const breeds = await getBreeds();

  
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div>
          {/* <Slider name="page" /> */}
          <Slider name="limit" />


      <LoadImages/>

          {/* {breeds && (
            <>
              {breeds.map((dogbreed) => (
                <div
                  key={dogbreed.id}
                  className="flex flex-col gap-[8px] items-center"
                >
                  <h1 className="text-2xl font-bold">{dogbreed.breed}</h1>
                  <p className="text-lg">{dogbreed.name}</p>
                </div>
              ))}
            </>
          )} */}
        </div>
      </main>
      <footer>Noeste Ijver</footer>
    </div>
  );
}
