import { v2 as cloudinary } from 'cloudinary';
import { NextResponse } from 'next/server';

// Configure Cloudinary with environment variables
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request) {
    // Validate Cloudinary credentials are present
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        console.error("Cloudinary credentials are missing. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to your .env file.");
        return NextResponse.json(
            { error: "El servicio de imágenes no está configurado. Contacta al administrador del sistema." },
            { status: 503 }
        );
    }

    try {
        const formData = await request.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json({ error: "No se recibió ningún archivo." }, { status: 400 });
        }

        // Convert File to base64 data URI for Cloudinary upload
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const base64 = buffer.toString('base64');
        const mimeType = file.type || 'image/jpeg';
        const dataUri = `data:${mimeType};base64,${base64}`;

        // Upload to Cloudinary inside the vivero-valentin folder
        const result = await cloudinary.uploader.upload(dataUri, {
            folder: 'vivero-valentin',
            allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif'],
            transformation: [
                { width: 800, height: 800, crop: 'limit', quality: 'auto:good', fetch_format: 'auto' }
            ]
        });

        return NextResponse.json({
            success: true,
            imageUrl: result.secure_url
        });

    } catch (error) {
        console.error("Error uploading to Cloudinary:", error);
        return NextResponse.json(
            { error: "Error al subir el archivo. Verifica que las credenciales de Cloudinary sean correctas." },
            { status: 500 }
        );
    }
}
