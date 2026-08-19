import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { password } = await request.json();
        const expected = process.env.ADMIN_PASSWORD || "viverovalentin123";

        if (password === expected) {
            return NextResponse.json({ success: true });
        }
        return NextResponse.json({ success: false, error: "Contraseña incorrecta." }, { status: 401 });
    } catch (error) {
        console.error("Error verifying admin password:", error);
        return NextResponse.json({ error: "Error de servidor." }, { status: 500 });
    }
}
