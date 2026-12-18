import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Github, Radio, Camera, Wifi, Activity, Cpu, Sparkles,
  BookOpen, Users, Star, GitFork, ShieldCheck
} from 'lucide-react';
import SmartGlasses3D from '../components/three/SmartGlasses3D';
import { api } from '../services/api';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [demoStreaming, setDemoStreaming] = useState(false);

  useEffect(() => {
    api
      .get('/projects')
      .then((res) => setFeatured((res.projects || []).slice(0, 3)))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-ov-border ov-grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-[#83E1B1]/5 via-transparent to-ov-bg pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#83E1B1]/10 border border-[#83E1B1]/30 text-xs font-mono text-[#83E1B1]">
              <span className="w-2 h-2 rounded-full bg-[#83E1B1] animate-pulse" />
              See Beyond. Build Together.
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-ov-text leading-[1.08]">
              Smart Glasses.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#83E1B1] to-[#B6F2D0]">
                Open Possibilities.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ov-muted max-w-xl leading-relaxed">
              Explore, build, customize, and contribute to the next generation of open-source wearable technology. Connect ESP32-CAM hardware, stream live vision over Wi-Fi, and experiment with modular AI.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/projects" className="ov-btn-primary">
                Explore Projects <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/esp32-setup" className="ov-btn-secondary">
                Get Started
              </Link>
              <a
                href="https://github.com/openvision-org"
                target="_blank"
                rel="noreferrer"
                className="ov-btn-secondary"
              >
                <Github className="w-4 h-4" /> View on GitHub
              </a>
            </div>

            {/* Live Device Status Preview (Honest Demo Mode until real device connects) */}
            <div className="ov-card p-4 space-y-3 max-w-xl">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-[#83E1B1]" />
                  <span className="text-xs font-mono uppercase tracking-wider text-ov-text font-semibold">
                    Live Device Status Preview
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  DEMO MODE — No Physical Device Connected
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-ov-surface border border-ov-border">
                  <div className="text-ov-muted text-[10px] uppercase">Device</div>
                  <div className="font-medium text-ov-text truncate mt-0.5">OpenVision Glasses</div>
                </div>
                <div className="p-2.5 rounded-lg bg-ov-surface border border-ov-border">
                  <div className="text-ov-muted text-[10px] uppercase">Connection</div>
                  <div className="font-mono text-ov-muted mt-0.5">Offline (Demo)</div>
                </div>
                <div className="p-2.5 rounded-lg bg-ov-surface border border-ov-border">
                  <div className="text-ov-muted text-[10px] uppercase flex items-center gap-1">
                    <Camera className="w-3 h-3" /> Camera
                  </div>
                  <div className="font-mono text-ov-muted mt-0.5">{demoStreaming ? 'Simulated' : 'Inactive'}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-ov-surface border border-ov-border">
                  <div className="text-ov-muted text-[10px] uppercase flex items-center gap-1">
                    <Wifi className="w-3 h-3" /> Wi-Fi
                  </div>
                  <div className="font-mono text-ov-muted mt-0.5">Disconnected</div>
                </div>
                <div className="p-2.5 rounded-lg bg-ov-surface border border-ov-border">
                  <div className="text-ov-muted text-[10px] uppercase flex items-center gap-1">
                    <Activity className="w-3 h-3" /> Streaming
                  </div>
                  <div className={`font-mono mt-0.5 ${demoStreaming ? 'text-[#83E1B1]' : 'text-ov-muted'}`}>
                    {demoStreaming ? 'Preview' : 'Stopped'}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  onClick={() => setDemoStreaming((s) => !s)}
                  className="text-xs font-mono text-[#83E1B1] hover:underline"
                >
                  {demoStreaming ? 'Stop Pipeline Preview' : 'Simulate Capture -> Wi-Fi Packet Flow'}
                </button>
                <Link to="/dashboard" className="text-xs font-medium text-ov-text hover:text-[#83E1B1] inline-flex items-center gap-1">
                  Connect Real ESP32-CAM <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SmartGlasses3D />
          </div>
        </div>
      </section>

      {/* Core Platform Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Ecosystem Architecture</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ov-text mt-1">
              Everything you need from solder joint to AI inference
            </h2>
          </div>
          <Link to="/docs" className="text-sm text-[#83E1B1] hover:underline inline-flex items-center gap-1">
            Read Architecture Docs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              to: '/hardware',
              icon: Cpu,
              title: 'Hardware Lab',
              desc: 'Complete pinouts, wiring diagrams, BOM cost calculator, and compatibility checks for ESP32-CAM & sensors.',
            },
            {
              to: '/dashboard',
              icon: Radio,
              title: 'Live Wi-Fi Dashboard',
              desc: 'Connect directly to your ESP32-CAM MJPEG stream on local Wi-Fi with snapshot capture and privacy controls.',
            },
            {
              to: '/ai-lab',
              icon: Sparkles,
              title: 'AI Vision Lab',
              desc: 'Modular FastAPI + OpenCV workspace for object detection, OCR, scene analysis, and visual Q&A.',
            },
            {
              to: '/community',
              icon: Users,
              title: 'Global Maker Community',
              desc: 'Fork open-source builds, submit firmware snippets, vote on the roadmap, and collaborate.',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link key={pillar.to} to={pillar.to} className="ov-card-hover p-6 space-y-3 group">
                <div className="w-10 h-10 rounded-lg bg-[#83E1B1]/15 border border-[#83E1B1]/30 flex items-center justify-center group-hover:bg-[#83E1B1]/25 transition-colors">
                  <Icon className="w-5 h-5 text-[#83E1B1]" />
                </div>
                <h3 className="font-display font-bold text-lg text-ov-text">{pillar.title}</h3>
                <p className="text-sm text-ov-muted leading-relaxed">{pillar.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Open-Source Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Community Builds</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ov-text mt-1">
              Featured Open-Source Projects
            </h2>
          </div>
          <Link to="/projects" className="ov-btn-secondary !py-2 !px-4 text-xs">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((proj) => (
            <Link key={proj.id || proj.slug} to={`/projects/${proj.slug}`} className="ov-card-hover p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#83E1B1]/15 text-[#83E1B1]">
                    {proj.category}
                  </span>
                  <span className="text-xs font-mono text-ov-muted">{proj.difficulty}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-ov-text">{proj.name}</h3>
                <p className="text-sm text-ov-muted line-clamp-3">{proj.summary}</p>
              </div>
              <div className="pt-4 border-t border-ov-border flex items-center justify-between text-xs text-ov-muted font-mono">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1"><Star className="w-3.5 h-3.5 text-[#83E1B1]" /> {proj.stars}</span>
                  <span className="inline-flex items-center gap-1"><GitFork className="w-3.5 h-3.5" /> {proj.forks}</span>
                </div>
                <span>~${proj.estimatedCostUsd} BOM</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Privacy & Open-Source Commitment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="ov-card p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gradient-to-r from-ov-card to-ov-surface">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#83E1B1]">
              <ShieldCheck className="w-4 h-4" /> Privacy-First Wearable Architecture
            </div>
            <h3 className="font-display font-bold text-2xl text-ov-text">
              Your camera never activates without your explicit action.
            </h3>
            <p className="text-sm text-ov-muted">
              OpenVision streams stay on your local Wi-Fi network. No hidden telemetry, no silent cloud uploads, and 100% auditable MIT-licensed firmware.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link to="/learn" className="ov-btn-secondary">
              <BookOpen className="w-4 h-4" /> Start Learning
            </Link>
            <Link to="/contribute" className="ov-btn-primary">
              Contribute
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
