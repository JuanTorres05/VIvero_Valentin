import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/products
export async function GET() {
    try {
        const products = await prisma.product.findMany();
        return NextResponse.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json({ error: "Error fetching products" }, { status: 500 });
    }
}

// POST /api/products
export async function POST(request) {
    try {
        const body = await request.json();
        
        // Basic validation
        const { 
            name, 
            spanishName, 
            category, 
            price, 
            careLevel, 
            careLevelCode, 
            light, 
            lightCode, 
            petSafe, 
            image, 
            description 
        } = body;

        if (!name || !price || !category) {
            return NextResponse.json({ error: "Missing required fields: name, price, and category are required." }, { status: 400 });
        }

        const newProduct = await prisma.product.create({
            data: {
                name,
                spanishName: spanishName || "",
                category,
                price: parseFloat(price),
                careLevel: careLevel || "Bajo",
                careLevelCode: careLevelCode || "poco",
                light: light || "Indirecta",
                lightCode: lightCode || "indirecta",
                petSafe: !!petSafe,
                image: image || "",
                description: description || ""
            }
        });

        return NextResponse.json(newProduct, { status: 201 });
    } catch (error) {
        console.error("Error creating product:", error);
        return NextResponse.json({ error: "Error creating product" }, { status: 500 });
    }
}
