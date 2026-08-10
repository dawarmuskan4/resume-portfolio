// app/api/cloudinary/upload/route.ts
import { v2 as cloudinary } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";
import { Readable } from "stream";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

//console.log("CLOUDINARY_CLOUD_NAME =========> ", process.env.CLOUDINARY_CLOUD_NAME)
//console.log("CLOUDINARY_API_KEY =========> ", process.env.CLOUDINARY_API_KEY)
//console.log("CLOUDINARY_API_SECRET =========> ", process.env.CLOUDINARY_API_SECRET)

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as Blob;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  const uploadStream = () =>
    new Promise((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        { folder: "portfolio" },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      const readable = new Readable();
      readable._read = () => {};
      readable.push(buffer);
      readable.push(null);
      readable.pipe(upload);
    });

  try {
    const result = (await uploadStream()) as any;
    return NextResponse.json({ url: result.secure_url });
  } catch (err) {
    console.error("Cloudinary upload failed:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
