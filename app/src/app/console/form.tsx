"use client";

import { ChangeEvent, SubmitEvent, useState } from "react";
import { Download, Film, Music, Settings, Link2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useJob } from "./provider";

export const DownloaderForm = () => {
  const [formData, setFormData] = useState({
    url: "",
    mediaType: "video",
    resolution: "best",
    includeSubs: false,
    embedThumbnail: true,
  });
  const [showAdvanced, setShowAdvanced] = useState(false);

  const { addJob } = useJob();

  const { isPending, mutate } = useMutation<{
    status: string;
    url: string;
    jobId: string;
  }>({
    mutationFn: async () => {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to start download");
      }

      return res.json();
    },
    onSuccess: (data) => {
      addJob({
        mediaType: formData.mediaType,
        resolution: formData.resolution,
        includeSubs: formData.includeSubs,
        embedThumbnail: formData.embedThumbnail,
        status: data.status,
        jobId: data.jobId,
        url: data.url,
        progress: 0,
        createdAt: new Date().toISOString(),
      });
    },
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    const val =
      e.target instanceof HTMLInputElement && e.target.type === "checkbox"
        ? e.target.checked
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: val,
    }));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate();
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 overflow-hidden">
        {/* Header Section */}
        <div className="bg-linear-to-r from-violet-600 to-indigo-600 p-6 text-center">
          <h2 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
            <Download className="w-6 h-6" />
            Media Downloader
          </h2>
          <p className="text-indigo-100 text-sm mt-2 opacity-80">
            Powered by 6packprogrammer
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* URL Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Link2 className="w-4 h-4 text-violet-400" />
              Video URL
            </label>
            <input
              type="url"
              name="url"
              required
              placeholder="https://www.youtube.com/watch?v=..."
              value={formData.url}
              onChange={handleChange}
              className="w-full bg-gray-950 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all placeholder-gray-600"
            />
          </div>

          {/* Media Type Toggles */}
          <div className="grid grid-cols-2 gap-4">
            <label
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.mediaType === "video" ? "border-violet-500 bg-violet-500/10 text-violet-400" : "border-gray-800 bg-gray-950 text-gray-400 hover:border-gray-700"}`}
            >
              <input
                type="radio"
                name="mediaType"
                value="video"
                checked={formData.mediaType === "video"}
                onChange={handleChange}
                className="hidden"
              />
              <Film className="w-6 h-6 mb-2" />
              <span className="font-medium">Video + Audio</span>
            </label>

            <label
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.mediaType === "audio" ? "border-violet-500 bg-violet-500/10 text-violet-400" : "border-gray-800 bg-gray-950 text-gray-400 hover:border-gray-700"}`}
            >
              <input
                type="radio"
                name="mediaType"
                value="audio"
                checked={formData.mediaType === "audio"}
                onChange={handleChange}
                className="hidden"
              />
              <Music className="w-6 h-6 mb-2" />
              <span className="font-medium">Audio Only</span>
            </label>
          </div>

          {/* Quality Selection (Only show if video is selected) */}
          {formData.mediaType === "video" && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
              <label className="text-sm font-medium text-gray-300">
                Resolution
              </label>
              <select
                name="resolution"
                value={formData.resolution}
                onChange={handleChange}
                className="w-full bg-gray-950 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500 appearance-none"
              >
                <option value="best">Best Available</option>
                <option value="1080">1080p (FHD)</option>
                <option value="720">720p (HD)</option>
                <option value="480">480p (SD)</option>
              </select>
            </div>
          )}

          {/* Advanced Options Toggle */}
          <div className="pt-2 border-t border-gray-800">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Settings className="w-4 h-4" />
              {showAdvanced ? "Hide Advanced Options" : "Show Advanced Options"}
            </button>
          </div>

          {/* Advanced Options Panel */}
          {showAdvanced && (
            <div className="space-y-3 p-4 bg-gray-950 rounded-lg border border-gray-800 animate-in fade-in slide-in-from-top-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="includeSubs"
                  checked={formData.includeSubs}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-violet-500 focus:ring-violet-500 focus:ring-offset-gray-900 bg-gray-800 border-gray-700"
                />
                <span className="text-sm text-gray-300">Embed Subtitles</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="embedThumbnail"
                  checked={formData.embedThumbnail}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-violet-500 focus:ring-violet-500 focus:ring-offset-gray-900 bg-gray-800 border-gray-700"
                />
                <span className="text-sm text-gray-300">
                  Embed Thumbnail metadata
                </span>
              </label>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!formData.url || isPending}
            className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-gray-800 disabled:text-gray-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-900/20"
          >
            {isPending ? (
              <span className="animate-pulse flex items-center gap-2">
                Processing...
              </span>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Start Download
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
