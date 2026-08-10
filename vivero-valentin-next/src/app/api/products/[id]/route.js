import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/products/[id]
export async function GET(request, { params }) {
    try {
        const id = parseInt(params.id);
        if (isNaN(id)) {
            return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
        }

        const product = await prisma.product.findUnique({
            where: { id }
        });

        if (!product) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        return NextResponse.json(product);
    } catch (error) {
        console.error(`Error fetching product ${params.id}:`, error);
        return NextResponse.json({ error: "Error fetching product" }, { status: 500 });
    }
}

// PUT /api/products/[id]
export async function PUT(request, { params }) {
    try {
        const id = parseInt(params.id);
        if (isNaN(id)) {
            return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
        }

        const body = await request.json();
        
        // Check if product exists
        const exists = await prisma.product.findUnique({
            where: { id }
        });

        if (!exists) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        // Update fields if provided
        const updatedData = {};
        const fields = [
            'name', 'spanishName', 'category', 'price', 
            'careLevel', 'careLevelCode', 'light', 'lightCode', 
            'petSafe', 'image', 'description'
        ];

        fields.forEach(field => {
            if (body[field] !== undefined) {
                if (field === 'price') {
                    updatedData[field] = parseFloat(body[field]);
                } else if (field === 'petSafe') {
                    updatedData[field] = !!body[field];
                } else {
                    updatedData[field] = body[field];
                }
            }
        });

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: updatedData
        });

        return NextResponse.json(updatedProduct);
    } catch (error) {
        console.error(`Error updating product ${params.id}:`, error);
        return NextResponse.json({ error: "Error updating product" }, { status: 500 });
    }
}

// DELETE /api/products/[id]
export async function DELETE(request, { params }) {
    try {
        const id = parseInt(params.id);
        if (isNaN(id)) {
            return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
        }

        // Check if product exists
        const exists = await prisma.product.findUnique({
            where: { id }
        });

        if (!exists) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        await prisma.product.delete({
            where: { id }
        });

        return NextResponse.json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error(`Error deleting product ${params.id}:`, error);
        return NextResponse.json({ error: "Error deleting product" }, { status: 500 });
    }
}
