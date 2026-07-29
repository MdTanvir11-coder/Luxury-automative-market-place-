import { db } from "@/db";
import { products } from "@/db/schema";
import { ilike, or } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");

  if (!query) {
    return NextResponse.json({ products: [] });
  }

  const results = await db.query.products.findMany({
    where: or(
      ilike(products.name, `%${query}%`),
      ilike(products.description, `%${query}%`)
    ),
    limit: 10,
  });

  return NextResponse.json({ products: results });
}
