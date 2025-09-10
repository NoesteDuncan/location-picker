// write a nextjs route handler that fetches a random dog image from the dog.ceo api
import { NextResponse } from "next/server";

// write a get request handler that returns a random dog with some headers (from .env.local)
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type"); // Get 'type' from query
  const limit = searchParams.get("limit") || "1"; // Default to 10 if not provided
  const page = searchParams.get("page") || "0"; // Default to page 0 if not provided

let apiUrl =`https://dog.ceo/api/breeds/image/random/${limit}`

// console.log('limit ------------------------------------------->',limit)
  const res = await fetch(
    apiUrl,
    {
      cache: "no-store",
    }
  );
  const data: NextResponse = await res.json();
  return NextResponse.json(data, {
    headers: {
      "x-api-key": process.env.DOG_API_KEY || "default-value",
      "Content-Type": "application/json",
    },
  });
}
