import { useRef, useState } from "react";
import { Play } from "lucide-react";

const videoSrc = "https://assets.cdn.filesafe.space/nH6RXhbM4DOAIJBM547k/media/6a22b446f607d4002b8f41e2.mp4";

export default function VSLPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState("");
  const [shareStatus, setShareStatus] = useState("");

  const startVideo = async () => {
    if (!videoRef.current) return;
    setError("");
    setStarted(true);
    try {
      await videoRef.current.play();
    } catch {
      setError("Playback could not start. Try the video controls or open the video below.");
    }
  };

  const shareVideo = async () => {
    try {
      const url = new URL(window.location.href);
      url.hash = "presentation";
      await navigator.clipboard.writeText(url.toString());
      setShareStatus("Presentation link copied.");
    } catch {
      setShareStatus("Could not copy the link. Copy this page’s address from your browser to share it.");
    }
  };

  return (
    <div id="presentation" className="bg-slate-950 text-white border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full">
      <div className="px-5 py-4 border-b border-white/10">
        <h2 className="text-base font-bold">Quality of Earnings: Video Overview</h2>
        <p className="text-sm text-slate-300 mt-1">Learn about our approach to financial due diligence.</p>
      </div>
      <div className="relative bg-black">
        <video
          ref={videoRef}
          src={videoSrc}
          controls={started}
          preload="metadata"
          playsInline
          aria-label="ACE CPAs Quality of Earnings presentation"
          onError={() => setError("The video could not load. You can try opening it directly below.")}
          className="w-full aspect-video object-contain"
        />
        {!started && (
          <button type="button" onClick={startVideo} className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-950/80 p-6">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ace-orange">
              <Play aria-hidden="true" className="w-7 h-7 fill-current" />
            </span>
            <span className="font-bold text-lg">Watch the QOE overview</span>
          </button>
        )}
      </div>
      <div className="p-5 space-y-4 text-sm text-slate-300">
        {error && <p role="alert" className="text-red-200">{error} <a className="underline" href={videoSrc} target="_blank" rel="noreferrer">Open video</a></p>}
        <p>Our review considers adjusted EBITDA, revenue quality, cash flow, and working capital. The scope and timing depend on your transaction and the records available.</p>
        <a href="#what-we-analyze" className="inline-block underline underline-offset-4 text-white">Read the due diligence scope checklist</a>
        <div className="border-t border-white/10 pt-4">
          <button type="button" onClick={shareVideo} className="rounded-lg border border-white/30 px-4 py-2 text-white hover:bg-white/10">Copy presentation link</button>
          <p role="status" className="mt-2 text-sm">{shareStatus}</p>
        </div>
      </div>
    </div>
  );
}
