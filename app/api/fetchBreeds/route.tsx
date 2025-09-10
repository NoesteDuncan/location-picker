

// write a nextjs route handler that fetches a random dog image from the dog.ceo api
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type"); // Get 'type' from query
  const limit = searchParams.get("limit") || "1"; // Default to 10 if not provided
  const page = searchParams.get("page") || "0"; // Default to page 0 if not provided

  const apiUrl = `https://api.thedogapi.com/v1/breeds?limit=${limit}&page=${page}`;

  try {
    const res = await fetch(apiUrl, {
      headers: {
        "x-api-key": process.env.DOG_API_KEY || "default-value",
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`API request failed with status ${res.status}`);
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching data:", error);
    return NextResponse.json({ error: "Failed to fetch dog data" }, { status: 500 });
  }
}
