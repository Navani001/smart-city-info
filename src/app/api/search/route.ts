import prisma from "@/utils/prisma";
import { NextResponse } from "next/server";
import { LocationType } from "@/generated/prisma/enums";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const searchQuery = searchParams.get('search');
    const typeQuery = searchParams.get('type');
    const cityIdQuery = searchParams.get('cityId');

    let where: any = {};

    // Filter by location type (ATTRACTION, SCHOOL, HOSPITAL)
    if (typeQuery) {
      const upperType = typeQuery.toUpperCase();
      if (Object.values(LocationType).includes(upperType as LocationType)) {
        where.type = upperType as LocationType;
      }
    }

    // Filter by city ID
    if (cityIdQuery) {
      const cityId = parseInt(cityIdQuery);
      if (!isNaN(cityId)) {
        where.cityId = cityId;
      }
    }

    // Search by name (case-insensitive for MySQL is handled by collation)
    if (searchQuery) {
      where.name = {
        contains: searchQuery
      };
    }

    console.log("Search filters:", where);

    const locations = await prisma.location.findMany({
      where,
      include: {
        city: {
          select: {
            id: true,
            name: true,
            state: true,
            country: true
          }
        }
      },
      orderBy: {
        rating: 'desc'
      }
    });

    return NextResponse.json({ 
      success: true,
      count: locations.length,
      data: locations
    }, { status: 200 });

  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json({ 
      success: false,
      error: "Failed to search locations",
      message: err instanceof Error ? err.message : "Unknown error"
    }, { status: 500 });
  }
}