import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { stat } from "fs/promises";

export const dynamic = "force-dynamic";

const DOWNLOAD_PATH = path.join(process.cwd(), "..", "downloads");

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ jobId: string }> },
) {
  try {
    const { jobId } = await params;
    const jobDir = path.join(DOWNLOAD_PATH, jobId);

    if (!fs.existsSync(jobDir)) {
      return NextResponse.json(
        { error: "Download not found or expired" },
        { status: 404 },
      );
    }

    const files = fs.readdirSync(jobDir);
    if (files.length === 0) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const fileName = files[0];
    const filePath = path.join(jobDir, fileName);

    const fileStats = await stat(filePath);

    const fileStream = fs.createReadStream(filePath) as any;

    return new NextResponse(fileStream, {
      headers: {
        "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`,
        "Content-Length": fileStats.size.toString(),
        "Content-Type": "application/octet-stream",
      },
    });
  } catch (error) {
    console.error("Error serving file:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
