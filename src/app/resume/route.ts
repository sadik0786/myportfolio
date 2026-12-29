import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  const cvDir = path.join(process.cwd(), "public", "cv");

  if (!fs.existsSync(cvDir)) {
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }

  const pdfFiles = fs
    .readdirSync(cvDir)
    .filter((file) => file.toLowerCase().endsWith(".pdf"))
    .map((file) => {
      const fullPath = path.join(cvDir, file);
      return {
        name: file,
        fullPath,
        mtimeMs: fs.statSync(fullPath).mtimeMs,
      };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);

  if (pdfFiles.length === 0) {
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }

  const latestCv = pdfFiles[0];
  const fileBuffer = fs.readFileSync(latestCv.fullPath);

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${latestCv.name}"`,
      "Cache-Control": "no-store",
    },
  });
}
