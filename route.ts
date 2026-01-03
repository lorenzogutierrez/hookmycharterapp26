import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const s3Client = new S3Client({
  region: process.env.SPACES_REGION,                           // e.g. sfo3
  endpoint: `https://${process.env.SPACES_ENDPOINT}`,          // e.g. https://sfo3.digitaloceanspaces.com
  credentials: {
    accessKeyId: process.env.SPACES_KEY as string,
    secretAccessKey: process.env.SPACES_SECRET as string,
  },
});

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    // accept single or multiple: field name "file"
    const items = formData.getAll("file");
    if (!items.length) {
      return NextResponse.json({ ok: false, error: "file field is required" }, { status: 400 });
    }

    const uploaded: { key: string; url: string }[] = [];

    for (const item of items) {
      if (!(item instanceof File)) continue;

      // (optional) allowlist types
      // if (!/^image\//.test(item.type)) continue;

      const buf = Buffer.from(await item.arrayBuffer());
      const safeName = item.name?.replace(/[^\w.\-]/g, "_") || "upload.bin";
      const Key = `captain-boats/${Date.now()}-${Math.random().toString(36).slice(2)}-${safeName}`;

      await s3Client.send(new PutObjectCommand({
        Bucket: process.env.SPACES_BUCKET!,
        Key,
        Body: buf,
        ContentType: item.type || "application/octet-stream",
        ACL: "public-read", // remove if your Space is private
      }));

      const base =
        process.env.NEXT_PUBLIC_SPACES_BASE_URL ||
        `https://${process.env.SPACES_BUCKET}.${process.env.SPACES_ENDPOINT}`;
      uploaded.push({ key: Key, url: `${base}/${Key}` });
    }

    return NextResponse.json({ ok: true, uploaded }, { status: 200 });
  } catch (err: any) {
    console.error("Upload failed:", err);
    return NextResponse.json({ ok: false, error: String(err?.message || err) }, { status: 500 });
  }
}
