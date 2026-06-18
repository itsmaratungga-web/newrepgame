"use client";

import { useState, useRef } from "react";

interface GameIframeProps {
  src: string;
  title: string;
}

export default function GameIframe({ src, title }: GameIframeProps) {
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  return (
    <div className="relative bg-black rounded-xl overflow-hidden">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-10">
          <div className="text-center">
            <svg className="w-10 h-10 text-primary-500 animate-spin mx-auto" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <p className="mt-3 text-sm text-gray-400">Loading game...</p>
          </div>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        className={`w-full h-[500px] md:h-[600px] transition-opacity duration-300 ${loading ? "opacity-0" : "opacity-100"}`}
        allow="autoplay; fullscreen; *"
        allowFullScreen
        onLoad={() => setLoading(false)}
      />
    </div>
  );
}
