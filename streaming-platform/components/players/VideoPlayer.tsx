'use client';
import React from 'react';
import Hls from 'hls.js';
export default function VideoPlayer({ src }: { src: string }) {
const videoRef = React.useRef<HTMLVideoElement>(null);
React.useEffect(() => {
if (videoRef.current && Hls.isSupported()) {
const hls = new Hls();
hls.loadSource(src);
hls.attachMedia(videoRef.current);
return () => hls.destroy();
}
}, [src]);
return React.createElement('video', { ref: videoRef, controls: true, className: 'w-full rounded' });
}
