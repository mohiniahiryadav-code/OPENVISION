import { Glasses, Globe, Cpu, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Our Mission</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ov-text">
          See Beyond. Build Together.
        </h1>
        <p className="text-base sm:text-lg text-ov-muted leading-relaxed">
          OpenVision was founded to democratize wearable computing. Smart glasses shouldn't be locked behind proprietary ecosystems, opaque cloud telemetry, or thousand-dollar price tags. With a \$28 bill of materials and open-source firmware, anyone can build, inspect, and extend their own smart glasses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { icon: Glasses, title: 'Open Hardware', desc: '3D-printable frames, off-the-shelf ESP32-CAM & ESP32-S3 modules, and documented KiCad schematics.' },
          { icon: Cpu, title: 'Modular Software', desc: 'Swap MJPEG streams, FastAPI OpenCV nodes, YOLO detectors, or OLED HUDs via clean REST APIs.' },
          { icon: ShieldCheck, title: 'Privacy by Design', desc: 'Local Wi-Fi streaming by default. No background camera activation and no silent cloud uploads.' },
          { icon: Globe, title: 'Global Collaboration', desc: 'Built by makers, accessibility engineers, students, and researchers across the world.' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="ov-card p-6 space-y-2.5">
              <Icon className="w-6 h-6 text-[#83E1B1]" />
              <h3 className="font-display font-bold text-xl text-ov-text">{item.title}</h3>
              <p className="text-sm text-ov-muted leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="ov-card p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-xl text-ov-text">Ready to build your first pair?</h3>
          <p className="text-sm text-ov-muted">Follow the 9-step ESP32-CAM setup guide or explore community projects.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/esp32-setup" className="ov-btn-primary">Get Started</Link>
          <Link to="/projects" className="ov-btn-secondary">Explore Projects</Link>
        </div>
      </div>
    </div>
  );
}
