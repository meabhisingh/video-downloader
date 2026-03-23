import Link from "next/link";
import {
  Download,
  Film,
  Music,
  Settings,
  Zap,
  Shield,
  Link2,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* HERO SECTION */}
      <section className="text-center px-6 py-20 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 text-violet-400 rounded-full mb-6">
          <Zap className="w-4 h-4" />
          Fast • Free • Powerful
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Download Videos & Audio
          <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-500 to-indigo-500">
            {" "}
            In Seconds
          </span>
        </h1>

        <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
          Paste any link and instantly download videos or audio in your
          preferred format, resolution, and quality — powered by yt-dlp.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/console"
            className="px-8 py-4 bg-violet-600 hover:bg-violet-700 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-violet-900/30 transition"
          >
            <Download className="w-5 h-5" />
            Start Downloading
          </Link>

          <Link
            href="#features"
            className="px-8 py-4 border border-gray-700 hover:border-gray-500 rounded-xl text-gray-300 hover:text-white transition"
          >
            Explore Features
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="px-6 py-20 bg-gray-900 border-t border-gray-800"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-gray-950 border border-gray-800 hover:border-violet-500 transition">
            <Film className="w-8 h-8 text-violet-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Video Downloads</h3>
            <p className="text-gray-400 text-sm">
              Download videos in multiple resolutions including 1080p, 720p, and
              more.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-950 border border-gray-800 hover:border-violet-500 transition">
            <Music className="w-8 h-8 text-violet-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Audio Extraction</h3>
            <p className="text-gray-400 text-sm">
              Convert videos into high-quality audio files instantly.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gray-950 border border-gray-800 hover:border-violet-500 transition">
            <Settings className="w-8 h-8 text-violet-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Advanced Controls</h3>
            <p className="text-gray-400 text-sm">
              Choose resolution, embed subtitles, and include thumbnails.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="p-6 bg-gray-900 rounded-xl border border-gray-800">
              <Link2 className="w-6 h-6 text-violet-400 mb-3" />
              <h4 className="font-semibold mb-2">Paste URL</h4>
              <p className="text-gray-400 text-sm">
                Copy and paste any video or audio link into the downloader.
              </p>
            </div>

            <div className="p-6 bg-gray-900 rounded-xl border border-gray-800">
              <Settings className="w-6 h-6 text-violet-400 mb-3" />
              <h4 className="font-semibold mb-2">Choose Settings</h4>
              <p className="text-gray-400 text-sm">
                Select format, resolution, subtitles, and more.
              </p>
            </div>

            <div className="p-6 bg-gray-900 rounded-xl border border-gray-800">
              <Download className="w-6 h-6 text-violet-400 mb-3" />
              <h4 className="font-semibold mb-2">Download</h4>
              <p className="text-gray-400 text-sm">
                Hit download and get your media instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / BENEFITS */}
      <section className="px-6 py-20 bg-gray-900 border-t border-gray-800">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Built for Speed & Reliability
            </h2>
            <p className="text-gray-400 mb-6">
              Powered by yt-dlp, ensuring fast downloads, high compatibility,
              and consistent performance across platforms.
            </p>

            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-violet-400" />
                Secure & private downloads
              </li>
              <li className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-violet-400" />
                Lightning-fast processing
              </li>
              <li className="flex items-center gap-2">
                <Film className="w-4 h-4 text-violet-400" />
                Supports multiple platforms
              </li>
            </ul>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6 text-center">
            <h3 className="text-xl font-semibold mb-4">Ready to start?</h3>
            <p className="text-gray-400 mb-6">
              Paste your first link and experience seamless downloading.
            </p>

            <Link
              href="/console"
              className="w-full inline-flex justify-center items-center gap-2 px-6 py-4 bg-violet-600 hover:bg-violet-700 rounded-xl font-semibold transition"
            >
              <Download className="w-5 h-5" />
              Go to Downloader
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 text-sm py-10 border-t border-gray-800">
        © {new Date().getFullYear()} Media Downloader • Built with yt-dlp
      </footer>
    </div>
  );
}
