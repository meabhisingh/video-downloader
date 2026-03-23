import { Job, Worker } from "bullmq";
import { spawn } from "child_process";
import path from "path";
import fs from "fs";

const DOWNLOAD_PATH = "/downloads";

if (!fs.existsSync(DOWNLOAD_PATH)) {
  fs.mkdirSync(DOWNLOAD_PATH, { recursive: true });
}

interface DownloadJobData {
  url: string;
  mediaType: string; // or more strictly: 'video' | 'audio'
  resolution: string;
  includeSubs?: boolean;
  embedThumbnail?: boolean;
}

// Make sure this name ("download") exactly matches what you used to create `downloadQueue`
const worker = new Worker(
  "download",
  async (job: Job<DownloadJobData>) => {
    // Extract our form data from the job payload
    const { url, mediaType, resolution, includeSubs, embedThumbnail } =
      job.data;
    console.log(`⬇️ Downloading: ${url} (Type: ${mediaType})`);
    const jobId = job.id || "unknown-job";
    const jobDir = path.join(DOWNLOAD_PATH, jobId);

    if (!fs.existsSync(jobDir)) {
      fs.mkdirSync(jobDir, { recursive: true });
    }

    return new Promise((resolve, reject) => {
      const outFile = path.join(jobDir, "%(title)s.%(ext)s");

      // 1. Initialize the arguments array
      const ytArgs = ["--newline"];

      // 2. Handle Media Type & Resolution
      if (mediaType === "audio") {
        ytArgs.push("-x", "--audio-format", "mp3");
      } else {
        // Video formatting
        if (resolution === "best") {
          ytArgs.push(
            "-f",
            "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best",
          );
        } else {
          ytArgs.push(
            "-f",
            `bestvideo[height<=${resolution}][ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best`,
          );
        }
      }

      // 3. Handle Advanced Options
      if (includeSubs) {
        ytArgs.push("--write-subs", "--embed-subs", "--write-auto-subs");
      }
      if (embedThumbnail) {
        ytArgs.push("--embed-thumbnail");
      }

      // 4. Add output path and URL at the end
      ytArgs.push("-o", outFile);
      ytArgs.push(url);

      // 5. Spawn the process with our dynamic arguments
      const yt = spawn("yt-dlp", ytArgs);

      yt.stdout.on("data", async (data) => {
        const msg = data.toString();

        // Log to console if you want, but it gets noisy
        // console.log(msg);

        // yt-dlp progress line example: [download]  45.3% of ~50.00MiB at 1.2MiB/s
        const match = msg.match(/(\d+(\.\d+)?)%/);
        if (match) {
          const progress = parseFloat(match[1]);

          console.log(`📊 Progress Parsed: ${progress}%`);
          try {
            // Update BullMQ job progress
            await job.updateProgress(progress);
          } catch (err) {
            console.error("Progress update failed:", err);
          }
        }
      });

      yt.stderr.on("data", (data) =>
        console.error(`yt-dlp stderr: ${data.toString()}`),
      );

      yt.on("close", (code) => {
        if (code === 0) {
          console.log(`✅ Download complete: ${url}`);
          resolve(void 0);
        } else {
          reject(new Error(`yt-dlp exited with code ${code}`));
        }
      });
    });
  },
  {
    connection: {
      host: process.env.REDIS_HOST || "127.0.0.1",
      port: parseInt(process.env.REDIS_PORT || "6379"),
    },
    concurrency: 4,
  },
);

worker.on("ready", () => console.log("👷 Worker ready"));
worker.on("active", (job) => console.log(`🚀 Job started: ${job.id}`));
worker.on("completed", (job) => console.log(`✅ Job done: ${job.id}`));
worker.on("failed", (job, err) =>
  console.error(`❌ Job failed: ${job?.id}`, err),
);
