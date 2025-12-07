import prisma from "@/utils/prisma";
import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
export async function GET(req:any, res:any) {
 
   return NextResponse.json({ message: {
    data: await prisma.location.findMany({where: { type: 'ATTRACTION'}})
   } }, { status: 200 })
}