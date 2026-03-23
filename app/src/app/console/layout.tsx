import { JobProvider } from "./provider";
import { JobsTable } from "./table";
import { DownloaderForm } from "./form";

export default function DownloadDashboard() {
  return (
    <JobProvider>
      <div className="min-h-screen bg-gray-950 p-4 md:p-8 text-white font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side: The Form */}
          <div className="lg:col-span-1">
            <DownloaderForm />
          </div>

          {/* Right Side: The Table */}
          <div className="lg:col-span-2 bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-800 bg-gray-900/50">
              <h2 className="text-xl font-bold">Download Queue</h2>
            </div>

            <JobsTable />
          </div>
        </div>
      </div>{" "}
    </JobProvider>
  );
}

export const dynamic = "force-dynamic";
