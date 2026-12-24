import { YOUTUBE_IDS } from "../data/youtubeVideos";

// A lesson video: the YouTube player once the video has an ID, otherwise the file in public/Videos.
export default function LessonPlayer({ file, title, className, videoRef, onError }) {
  const id = YOUTUBE_IDS[file];

  if (id) {
    return (
      <iframe
        className={className}
        style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", border: 0, display: "block" }}
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`}
        title={title}
        loading="lazy"
        // YouTube refuses to play (error 153) if it cannot see which site is embedding it.
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <video ref={videoRef} className={className} controls playsInline preload="metadata" src={encodeURI(`/Videos/${file}`)} onError={onError} />
  );
}
