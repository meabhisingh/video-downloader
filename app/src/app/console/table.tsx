"use client";
import { Job } from "@/types";
import { AlertCircle, CheckCircle, Loader2, Play, Trash } from "lucide-react";
import { useEffect } from "react";
import { useJob } from "./provider";

export const JobsTable = () => {
  const { jobs } = useJob();

  return (
    <div className="overflow-x-auto flex-1 p-6">
      {jobs.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          No downloads yet. Submit a link to get started!
        </div>
      ) : (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-gray-800">
              <th className="pb-3 font-medium">URL / Title</th>
              <th className="pb-3 font-medium w-32">Status</th>
              <th className="pb-3 font-medium w-48">Progress</th>
              <th className="pb-3 font-medium w-24 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {jobs.map((job) => (
              <JobRow key={job.jobId} job={job} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

function JobRow({ job }: { job: Job }) {
  const { updateJob, removeJob } = useJob();

  useEffect(() => {
    if (job.status === "completed" || job.status === "failed") return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/progress/${job.jobId}`);
        const data = await res.json();

        updateJob(job.jobId, {
          status: data.status,
          progress: data.progress,
        });

        if (data.status === "completed" || data.status === "failed") {
          clearInterval(interval);
        }
      } catch (error) {
        console.error("Polling error", error);
      }
    }, 1500); // Poll every 1.5 seconds so we don't spam the server

    return () => clearInterval(interval);
  }, [job.jobId, job.status, updateJob]);

  // UI Helpers
  const isDone = job.status === "completed";
  const isFailed = job.status === "failed";
  const isActive = job.status === "active" || job.status === "waiting";

  return (
    <tr className="group hover:bg-gray-800/20 transition-colors">
      <td className="py-4 pr-4">
        <p
          className="text-sm font-medium truncate max-w-[200px] text-gray-200"
          title={job.url}
        >
          {job.url}
        </p>
        <p className="text-xs text-gray-500 uppercase mt-1">{job.mediaType}</p>
      </td>

      <td className="py-4">
        <div className="flex items-center gap-2 text-sm">
          {isActive && (
            <Loader2 className="w-4 h-4 text-violet-500 animate-spin" />
          )}
          {isDone && <CheckCircle className="w-4 h-4 text-emerald-500" />}
          {isFailed && <AlertCircle className="w-4 h-4 text-red-500" />}
          <span
            className={`capitalize ${isDone ? "text-emerald-500" : isFailed ? "text-red-500" : "text-gray-300"}`}
          >
            {status}
          </span>
        </div>
      </td>

      <td className="py-4 pr-4">
        {isActive ? (
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div
              className="bg-violet-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${job.progress}%` }}
            ></div>
          </div>
        ) : (
          <span className="text-sm text-gray-500">{job.progress}%</span>
        )}
      </td>

      <td className="py-4 text-right flex items-center gap-2">
        {isDone ? (
          <a
            href={`/api/serve/${job.jobId}`}
            download
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-lg text-sm font-medium transition-colors"
          >
            <Play className="w-4 h-4" /> Save
          </a>
        ) : (
          <span className="text-gray-600 text-sm">Wait...</span>
        )}

        <button
          onClick={() => removeJob(job.jobId)}
          className="cursor-pointer bg-white p-1 rounded-md transition-colors text-red-700 hover:bg-red-700/40 hover:text-white "
        >
          <Trash className=" h-4 w-4  " />
        </button>
      </td>
    </tr>
  );
}
