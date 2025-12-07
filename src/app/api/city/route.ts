import prisma from "@/utils/prisma";
import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
export async function GET(req: any, res: any) {
    try {


        return NextResponse.json({
            message: {
                data: await prisma.city.findMany()
            }
        }, { status: 200 })
    }
    catch (error) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 })
    }
}