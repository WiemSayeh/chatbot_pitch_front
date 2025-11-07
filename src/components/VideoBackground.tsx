import React, { Suspense } from "react";

function VideoFallback() {
  return <h1 style={{ color: "white", textAlign: "center" }}>Loading video...</h1>;
}

export default function VideoBackground() {
  return (
    <Suspense fallback={<VideoFallback />}>
      <video
        className="video-bg"
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
        }}
      >
        <source src="/video/bg-vid.webm" type="video/webm" />
      </video>
    </Suspense>
  );
}
