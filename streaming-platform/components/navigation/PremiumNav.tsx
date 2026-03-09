'use client';
import React from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
const navItems = [{ name: 'Home', path: '/' }, { name: 'Music', path: '/music' }, { name: 'Shorts', path: '/shorts' }, { name: 'Videos', path: '/videos' }, { name: 'Sports', path: '/sports' }, { name: 'Live', path: '/live' }, { name: 'Gaming', path: '/gaming' }, { name: 'Meetings', path: '/meetings' }, { name: 'Dashboard', path: '/dashboard' }];
export default function PremiumNav() {
const { scrollY } = useScroll();
const backgroundColor = useTransform(scrollY, [0, 100], ['rgba(10, 15, 24, 0)', 'rgba(10, 15, 24, 0.8)']);
const backdropBlur = useTransform(scrollY, [0, 100], [0, 25]);
return React.createElement(motion.nav, { className: 'fixed top-0 left-0 right-0 z-50 glass border-b border-white/10', style: { backgroundColor } }, React.createElement('div', { className: 'container mx-auto px-6' }, React.createElement('div', { className: 'flex items-center justify-between h-20' }, React.createElement(Link, { href: '/', className: 'text-2xl font-black' }, React.createElement('span', { className: 'bg-gradient-to-r from-eco-green to-cyan-neon bg-clip-text text-transparent' }, 'ZERO'), React.createElement('span', { className: 'text-white' }, 'STREAM')), React.createElement('div', { className: 'hidden md:flex items-center gap-8' }, navItems.map(item => React.createElement(Link, { key: item.path, href: item.path, className: 'text-gray-300 hover:text-eco-green transition-colors font-medium relative group' }, item.name, React.createElement('span', { className: 'absolute bottom-0 left-0 w-0 h-0.5 bg-eco-green group-hover:w-full transition-all duration-300' })))), React.createElement('button', { className: 'glass px-6 py-2 rounded-full text-eco-green font-bold hover:glow-green transition-shadow' }, 'Sign In'))));
}
