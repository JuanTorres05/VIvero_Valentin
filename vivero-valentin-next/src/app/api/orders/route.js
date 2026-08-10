import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// POST /api/orders
export async function POST(request) {
    try {
        const body = await request.json();
        const { customer, address, phone, total, items, paymentMethod, notes } = body;

        // Basic validation
        if (!customer || !total || !items) {
            return NextResponse.json({ error: "Campos requeridos faltantes: nombre, total e ítems." }, { status: 400 });
        }

        const itemsPayload = {
            items: Array.isArray(items) ? items : [],
            paymentMethod: paymentMethod || "Efectivo",
            notes: notes || ""
        };

        const newOrder = await prisma.order.create({
            data: {
                customer,
                address: address || "",
                phone: phone || "",
                total: parseFloat(total),
                items: JSON.stringify(itemsPayload)
            }
        });

        return NextResponse.json(newOrder, { status: 201 });
    } catch (error) {
        console.error("Error creating order:", error);
        return NextResponse.json({ error: "Error creating order" }, { status: 500 });
    }
}
