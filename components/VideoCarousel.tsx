import React, { useState, useRef } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';

interface VideoItem {
  src: string;
  title: string;
  poster: string;
  // Which part of the vertical video to keep in the wide frame.
  focus: string;
}

// Order matters: the first video is the one visitors see first. The does
// video sits between the two buck videos.
const videos: VideoItem[] = [
  // B-28 stands mid-frame in a wide field, so aim the crop just below center
  // to keep his antlers and feet in frame. The other two look best with the
  // crop aimed higher to keep antlers in frame.
  { src: '/videos/b28-video.mp4', title: 'B-28', poster: '/images/video-posters/b28-video.jpg', focus: 'object-[50%_56%]' },
  { src: '/videos/video2.mp4', title: 'Our Herd', poster: '/images/video-posters/video2.jpg', focus: 'object-[50%_38%]' },
  { src: '/videos/video1.mp4', title: 'Ranch Life', poster: '/images/video-posters/video1.jpg', focus: 'object-[50%_38%]' },
];

const VideoCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const playVideo = (video: HTMLVideoElement) => {
    video.muted = isMuted;
    video.play().then(
      () => setIsPlaying(true),
      () => {
        // Browsers can refuse to start a video with sound unless the visitor
        // just tapped something. Fall back to muted rather than not playing.
        if (!video.muted) {
          video.muted = true;
          setIsMuted(true);
          video.play().then(() => setIsPlaying(true), () => setIsPlaying(false));
        } else {
          setIsPlaying(false);
        }
      },
    );
  };

  // Switch to another video. Moving to a video starts it playing.
  const goTo = (index: number, autoplay = true) => {
    const current = videoRefs.current[currentIndex];
    if (current && index !== currentIndex) {
      current.pause();
      current.currentTime = 0;
    }
    setCurrentIndex(index);
    const next = videoRefs.current[index];
    if (next && autoplay) {
      playVideo(next);
    } else {
      setIsPlaying(false);
    }
  };

  const goToPrevious = () => goTo(currentIndex === 0 ? videos.length - 1 : currentIndex - 1);
  const goToNext = () => goTo(currentIndex === videos.length - 1 ? 0 : currentIndex + 1);

  const togglePlay = () => {
    const currentVideo = videoRefs.current[currentIndex];
    if (!currentVideo) return;
    if (isPlaying) {
      currentVideo.pause();
      setIsPlaying(false);
    } else {
      playVideo(currentVideo);
    }
  };

  const toggleMute = () => {
    const currentVideo = videoRefs.current[currentIndex];
    if (currentVideo) {
      currentVideo.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // When a video finishes, roll on to the next one. After the last video,
  // go back to the first and stop rather than looping forever.
  const handleVideoEnd = () => {
    if (currentIndex < videos.length - 1) {
      goTo(currentIndex + 1);
    } else {
      goTo(0, false);
    }
  };

  return (
    <section className="py-24 bg-ranch-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-ranch-gold uppercase tracking-widest text-sm font-bold">Ranch Life</span>
          <h2 className="text-4xl font-serif font-bold text-white mt-2 mb-4">See Our Operation</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Get a glimpse of daily life at CR Fallow and see our chocolate fallow deer in action.
          </p>
        </div>

        {/* Main Video Display */}
        {/* Wide 16:9 frame for a dramatic look. The videos were filmed
            vertically, so object-cover crops them; each video's `focus` sets
            which part stays in frame. */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
            {videos.map((video, index) => (
              <video
                key={video.src}
                ref={(el) => { videoRefs.current[index] = el; }}
                src={video.src}
                className={`absolute inset-0 w-full h-full object-cover ${video.focus} transition-opacity duration-500 ${
                  index === currentIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                poster={video.poster}
                muted={isMuted}
                playsInline
                preload={index === currentIndex ? 'auto' : 'metadata'}
                onEnded={handleVideoEnd}
              />
            ))}

            {/* Video Overlay Controls */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
              {/* Center Play Button */}
              <button
                onClick={togglePlay}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full p-6 transition-all transform hover:scale-110"
              >
                {isPlaying ? (
                  <Pause className="text-white" size={40} />
                ) : (
                  <Play className="text-white ml-1" size={40} />
                )}
              </button>

              {/* Sound toggle sits top-right so the site's chat button can't cover it on phones */}
              <button
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full p-3 transition-all"
                >
                  {isMuted ? (
                    <VolumeX className="text-white" size={20} />
                  ) : (
                    <Volume2 className="text-white" size={20} />
                  )}
              </button>

              {/* Bottom Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-white">
                  <h3 className="font-serif font-bold text-lg">{videos[currentIndex].title}</h3>
                  <p className="text-sm text-slate-300">{currentIndex + 1} of {videos.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full p-3 transition-all transform hover:scale-110"
          >
            <ChevronLeft className="text-white" size={28} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full p-3 transition-all transform hover:scale-110"
          >
            <ChevronRight className="text-white" size={28} />
          </button>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex justify-center gap-4 mt-8">
          {videos.map((video, index) => (
            <button
              key={video.src}
              onClick={() => goTo(index)}
              aria-label={`Play ${video.title}`}
              className={`relative w-24 h-16 rounded-lg overflow-hidden transition-all ${
                index === currentIndex
                  ? 'ring-2 ring-ranch-gold scale-105'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={video.poster}
                alt={video.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 ${index === currentIndex ? 'bg-ranch-gold/20' : 'bg-black/30'}`} />
            </button>
          ))}
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {videos.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              aria-label={`Go to video ${index + 1}`}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-ranch-gold w-6' : 'bg-slate-600 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
