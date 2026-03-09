'use client';
import React from 'react';
import VideoPlayer from '../../components/players/VideoPlayer';
const sampleVideos = [
{ id: 1, title: 'Green Energy Documentary', duration: '45:00', src: '/video/sample1.m3u8' },
{ id: 2, title: 'Sustainable Streaming', duration: '30:00', src: '/video/sample2.m3u8' }
];
export default function VideosPage() {
return React.createElement('div', { className: 'p-8' }, React.createElement('h1', { className: 'text-3xl font-bold mb-6' }, 'Video Library'), React.createElement('div', { className: 'grid gap-6' }, sampleVideos.map(video => React.createElement('div', { key: video.id, className: 'bg-gray-800 p-4 rounded' }, React.createElement('h3', { className: 'font-bold text-xl mb-2' }, video.title), React.createElement('p', { className: 'text-gray-400 mb-4' }, video.duration), React.createElement(VideoPlayer, { src: video.src })))));
}
