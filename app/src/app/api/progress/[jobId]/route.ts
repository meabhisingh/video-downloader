import { downloadQueue } from "@/queues";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ jobId: string }> },
) {
  try {
    const { jobId } = await params;

    const job = await downloadQueue.getJob(jobId);

    console.log("Found job", jobId);

    if (!job) {
      return NextResponse.json(
        { error: "Job not found", progress: 0 },
        { status: 404 },
      );
    }

    const status = await job.getState();
    const progress = job.progress ?? 0;

    console.log("Job progress", {
      status,
      progress,
    });

    return NextResponse.json({
      id: job.id,
      status,
      progress,
      failedReason: job.failedReason,
    });
  } catch (error) {
    console.error("Error fetching job status:", error);
    return NextResponse.json(
      { error: "Internal server error", progress: 0 },
      { status: 500 },
    );
  }
}
