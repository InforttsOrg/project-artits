import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Linkedin, ExternalLink, Users, Mail, Phone, MapPin, Check } from 'lucide-react';
import { trackVisitorEvent, getTodayVisitorCount, fetchLiveVisitorCount } from '../utils/visitorTracker';

interface RecruiterConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterConnectModal: React.FC<RecruiterConnectModalProps> = ({ isOpen, onClose }) => {
  const [visitorCount, setVisitorCount] = useState<number>(() => getTodayVisitorCount());
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    // Track modal opening
    trackVisitorEvent('recruiter_modal_open', { path: window.location.pathname });
    fetchLiveVisitorCount().then(c => {
      if (c) setVisitorCount(c);
    });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    // Lock body scroll while modal is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Handle Escape key to close modal
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Esc') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkedInClick = () => {
    trackVisitorEvent('linkedin_click', {
      source: 'recruiter_connect_modal',
      path: window.location.pathname
    });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('sahil.artits.rathee@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[999999] overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      {/* 1. Dedicated Fullscreen Backdrop with immediate click dismissal */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity cursor-pointer animate-fadeIn"
        aria-hidden="true"
      />

      {/* 2. Scroll-friendly flex wrapper that centers when space allows, never overflows top */}
      <div
        onClick={onClose}
        className="relative min-h-full flex justify-center items-center p-3 sm:p-6 cursor-pointer"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md my-auto bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-2xl text-zinc-100 flex flex-col gap-4 overflow-hidden cursor-default z-10"
        >
        
        {/* Ambient Top Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-48 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative flex items-center justify-between border-b border-zinc-800/80 pb-3.5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0a66c2]/10 border border-[#0a66c2]/30 flex items-center justify-center text-[#0a66c2] shadow-inner">
              <Linkedin className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">Recruiter & Leadership</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-medium">
                  VERIFIED
                </span>
              </div>
              <p className="text-xs text-zinc-400">Executive connect • Senior &amp; Staff roles: Software, DevOps, Security, Management</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-1 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TODAY'S VISITORS TODAY TELEMETRY CARD */}
        <div className="relative p-3.5 sm:p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                  Live Traffic Telemetry
                </span>
              </div>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-black text-white font-mono tracking-tight">
                  {visitorCount}
                </span>
                <span className="text-xs text-emerald-400 font-medium">Verified Visits Today</span>
              </div>
            </div>
          </div>
          <div className="hidden sm:flex flex-col items-end text-right">
            <span className="text-[10px] font-mono text-zinc-500">Telemetry</span>
            <span className="text-[11px] text-zinc-400 font-mono">Edge Live</span>
          </div>
        </div>

        {/* PRIMARY CTA: CHECK SAHIL ON LINKEDIN */}
        <div className="flex flex-col gap-2 pt-0.5">
          <a
            href="https://linkedin.com/in/rttss-sahil"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkedInClick}
            className="w-full py-3 px-4 rounded-2xl bg-[#0a66c2] hover:bg-[#004182] active:scale-[0.98] text-white font-bold text-sm transition-all flex items-center justify-center gap-2.5 shadow-xl shadow-blue-900/30 cursor-pointer group btn-linkedin"
          >
            <Linkedin className="w-4 h-4 fill-current" />
            <span>Check Sahil on LinkedIn</span>
            <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <p className="text-[11px] text-center text-zinc-500">
            View full endorsements, recommendations, and message directly on LinkedIn
          </p>
        </div>

        {/* QUICK DIRECT CONTACT CHIPS */}
        <div className="pt-2 border-t border-zinc-800/80 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-zinc-500" />
              Direct Email:
            </span>
            <button
              onClick={copyEmail}
              className="text-zinc-200 hover:text-white font-mono text-xs flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>sahil.artits.rathee@gmail.com</span>
              {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : null}
            </button>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-zinc-500" />
              Phone / WhatsApp:
            </span>
            <a
              href="tel:+919625213480"
              className="text-zinc-200 hover:text-white font-mono text-xs"
            >
              +91 96252 13480
            </a>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-zinc-500" />
              Location:
            </span>
            <span className="text-zinc-300 text-xs">
              Sector 46, Gurugram, India • Remote Worldwide
            </span>
          </div>
        </div>

      </div>
      </div>
    </div>,
    document.body
  );
};
