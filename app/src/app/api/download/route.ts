import { downloadQueue } from "@/queues";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { url, mediaType, resolution, includeSubs, embedThumbnail } =
      await req.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    const job = await downloadQueue.add("download-job", {
      url,
      mediaType,
      resolution,
      includeSubs,
      embedThumbnail,
    });

    return NextResponse.json({ status: "queued", url, jobId: job.id });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
