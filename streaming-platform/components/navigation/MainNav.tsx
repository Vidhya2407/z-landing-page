import React from 'react';
import Link from 'next/link';
const navItems = [
{ name: 'Home', path: '/' },
{ name: 'Music', path: '/music' },
{ name: 'Shorts', path: '/shorts' },
{ name: 'Videos', path: '/videos' },
{ name: 'Sports', path: '/sports' },
{ name: 'Live', path: '/live' },
{ name: 'Gaming', path: '/gaming' },
{ name: 'Meetings', path: '/meetings' },
{ name: 'Dashboard', path: '/dashboard' }
];
export default function MainNav() {
return React.createElement('nav', { className: 'flex gap-4 p-4 bg-green-950 text-white' }, navItems.map(item => React.createElement(Link, { key: item.path, href: item.path, className: 'px-4 py-2 hover:bg-green-800 rounded' }, item.name)));
}
