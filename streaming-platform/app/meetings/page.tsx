'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const meetingTypes = [
  {
    title: 'Climate Webinar',
    description: 'Host large-scale climate education sessions with up to 10,000 attendees.',
    capacity: '10,000 attendees',
    co2: '0 kg CO₂',
    accentColor: 'rgba(0,229,186,0.15)',
    border: 'rgba(0,229,186,0.25)',
    iconBg: 'rgba(0,229,186,0.2)',
    textColor: 'rgb(0,229,186)'
  },
  {
    title: 'Team Meeting',
    description: 'Eco-optimized video calls with real-time carbon tracking per participant.',
    capacity: '250 participants',
    co2: '0.002 kg CO₂',
    accentColor: 'rgba(0,128,255,0.12)',
    border: 'rgba(0,128,255,0.22)',
    iconBg: 'rgba(0,128,255,0.18)',
    textColor: 'rgb(96,165,250)'
  },
  {
    title: 'Green Conference',
    description: 'Full-featured virtual conferences with sustainability impact reports.',
    capacity: '1,000 attendees',
    co2: '0.01 kg CO₂',
    accentColor: 'rgba(147,51,234,0.12)',
    border: 'rgba(147,51,234,0.22)',
    iconBg: 'rgba(147,51,234,0.18)',
    textColor: 'rgb(196,132,252)'
  }
];

const upcomingMeetings = [
  { title: 'Climate Policy Q&A', time: 'Today, 3:00 PM', attendees: 842, status: 'Starting Soon' },
  { title: 'Zero Waste Workshop', time: 'Tomorrow, 10:00 AM', attendees: 124, status: 'Scheduled' },
  { title: 'Solar Energy Summit', time: 'Dec 28, 2:00 PM', attendees: 3280, status: 'Scheduled' }
];

function VideoIcon() {
  return (
    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function LeafIconSm() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 21c0-8 4-12 8-12s8 4 8 12M12 9c-3-6-6-6-8-4M12 9c3-6 6-6 8-4M12 9v12" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

export default function MeetingsPage() {
  const glassBg = {
    background: 'linear-gradient(135deg, rgba(15,25,35,0.9), rgba(10,20,30,0.8))',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(0,229,186,0.15)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
  };

  return (
    <main className="min-h-screen" style={{ background: '#0A0F18' }}>
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&q=80"
          alt=""
          fill
          className="object-cover opacity-[0.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark-base via-navy-deep to-dark-base opacity-95" />
        <div className="absolute rounded-full" style={{
          width: '600px', height: '600px', top: '-100px', left: '-150px',
          background: 'radial-gradient(circle, rgba(0,229,186,0.06), transparent 70%)',
          filter: 'blur(80px)'
        }} />
        <div className="absolute rounded-full" style={{
          width: '400px', height: '400px', bottom: '5%', right: '5%',
          background: 'radial-gradient(circle, rgba(0,128,255,0.05), transparent 70%)',
          filter: 'blur(60px)'
        }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 space-y-10">
        {/* Page Header */}
        <motion.div
          className="flex items-center gap-5"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{
            background: 'linear-gradient(135deg, rgba(0,229,186,0.4), rgba(0,128,255,0.3))',
            border: '1px solid rgba(0,229,186,0.3)',
            boxShadow: '0 0 32px rgba(0,229,186,0.2)'
          }}>
            <VideoIcon />
          </div>
          <div>
            <h1 className="text-4xl font-black text-white">Meeting Streaming</h1>
            <p className="text-gray-400 mt-1">Host zero-carbon webinars and meetings with live CO₂ tracking</p>
          </div>
        </motion.div>

        {/* Quick Action Bar */}
        <motion.div
          className="flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {['Start Instant Meeting', 'Schedule Meeting', 'Join with Code'].map((action, i) => (
            <motion.button
              key={action}
              className="px-5 py-2.5 rounded-full text-sm font-semibold"
              style={{
                background: i === 0
                  ? 'linear-gradient(135deg, rgba(0,229,186,1), rgba(0,201,167,0.9))'
                  : 'rgba(255,255,255,0.06)',
                color: i === 0 ? 'rgb(10,15,24)' : 'rgba(255,255,255,0.85)',
                border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.12)',
                boxShadow: i === 0 ? '0 4px 16px rgba(0,229,186,0.25)' : 'none'
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {action}
            </motion.button>
          ))}
        </motion.div>

        {/* Meeting Types */}
        <div>
          <motion.h2
            className="text-xl font-bold text-white mb-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Meeting Types
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-5">
            {meetingTypes.map((type, i) => (
              <motion.div
                key={type.title}
                className="p-5 rounded-2xl cursor-pointer"
                style={{ background: type.accentColor, border: `1px solid ${type.border}` }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{
                  background: type.iconBg
                }}>
                  <svg className="w-5 h-5" fill="none" stroke={type.textColor} strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                  </svg>
                </div>
                <h3 className="font-bold text-white mb-1.5">{type.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-3">{type.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1" style={{
                    background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)'
                  }}>
                    <span className="text-gray-400"><UsersIcon /></span>
                    {type.capacity}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1" style={{
                    background: 'rgba(0,229,186,0.1)', color: 'rgb(0,229,186)'
                  }}>
                    <LeafIconSm />
                    {type.co2}/hr
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Upcoming Meetings */}
        <motion.div
          className="rounded-3xl p-6"
          style={glassBg}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-eco-green" style={{
              background: 'rgba(0,229,186,0.12)', border: '1px solid rgba(0,229,186,0.2)'
            }}>
              <CalendarIcon />
            </div>
            <h2 className="text-lg font-bold text-white">Upcoming Meetings</h2>
          </div>

          <div className="space-y-3">
            {upcomingMeetings.map((meeting) => (
              <motion.div
                key={meeting.title}
                className="flex items-center justify-between p-4 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                whileHover={{ backgroundColor: 'rgba(0,229,186,0.04)', borderColor: 'rgba(0,229,186,0.18)' }}
              >
                <div>
                  <div className="text-sm font-semibold text-white">{meeting.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{meeting.time}</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-bold text-eco-green">{meeting.attendees.toLocaleString()}</div>
                    <div className="text-[10px] text-gray-500">registered</div>
                  </div>
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full" style={{
                    background: meeting.status === 'Starting Soon' ? 'rgba(0,229,186,0.18)' : 'rgba(255,255,255,0.06)',
                    color: meeting.status === 'Starting Soon' ? 'rgb(0,229,186)' : 'rgba(255,255,255,0.5)',
                    border: `1px solid ${meeting.status === 'Starting Soon' ? 'rgba(0,229,186,0.35)' : 'rgba(255,255,255,0.1)'}`
                  }}>
                    {meeting.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Carbon impact strip */}
        <motion.div
          className="rounded-2xl p-4 flex items-center gap-3"
          style={{
            background: 'linear-gradient(135deg, rgba(0,229,186,0.07), rgba(0,128,255,0.05))',
            border: '1px solid rgba(0,229,186,0.18)'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
        >
          <div className="text-eco-green flex-shrink-0">
            <LeafIconSm />
          </div>
          <p className="text-xs text-gray-400">
            ZSTREAM meetings use <span className="text-eco-green font-semibold">72% less bandwidth</span> than conventional platforms — saving an average of <span className="text-eco-green font-semibold">0.42 kg CO₂</span> per hour-long meeting.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
