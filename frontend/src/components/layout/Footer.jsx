import { Link } from 'react-router-dom';
import { Glasses, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-ov-border bg-ov-surface/60 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Glasses className="w-5 h-5 text-[#83E1B1]" />
            <span className="font-display font-bold text-lg text-ov-text">OpenVision</span>
          </div>
          <p className="text-sm text-ov-muted">
            "See Beyond. Build Together." — An open-source community making smart glasses technology accessible, customizable, and collaborative.
          </p>
          <a
            href="https://github.com/openvision-org"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#83E1B1] hover:underline"
          >
            <Github className="w-4 h-4" /> github.com/openvision-org
          </a>
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm text-ov-text mb-3">Platform</h4>
          <ul className="space-y-2 text-sm text-ov-muted">
            <li><Link to="/projects" className="hover:text-[#83E1B1]">Explore Projects</Link></li>
            <li><Link to="/dashboard" className="hover:text-[#83E1B1]">Live Smart Glasses Dashboard</Link></li>
            <li><Link to="/ai-lab" className="hover:text-[#83E1B1]">AI Vision Lab</Link></li>
            <li><Link to="/playground" className="hover:text-[#83E1B1]">Code Playground</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm text-ov-text mb-3">Hardware & Docs</h4>
          <ul className="space-y-2 text-sm text-ov-muted">
            <li><Link to="/hardware" className="hover:text-[#83E1B1]">Hardware Lab</Link></li>
            <li><Link to="/esp32-setup" className="hover:text-[#83E1B1]">ESP32-CAM Setup Guide</Link></li>
            <li><Link to="/docs" className="hover:text-[#83E1B1]">Developer Documentation</Link></li>
            <li><Link to="/learn" className="hover:text-[#83E1B1]">Learning Hub</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm text-ov-text mb-3">Community</h4>
          <ul className="space-y-2 text-sm text-ov-muted">
            <li><Link to="/community" className="hover:text-[#83E1B1]">Discussions & Roadmap</Link></li>
            <li><Link to="/contribute" className="hover:text-[#83E1B1]">Contribute to OpenVision</Link></li>
            <li><Link to="/about" className="hover:text-[#83E1B1]">About OpenVision</Link></li>
            <li><Link to="/settings" className="hover:text-[#83E1B1]">Settings & Credentials</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ov-border py-4 px-4 sm:px-6 text-center text-xs text-ov-muted">
        OpenVision Ecosystem • MIT Licensed Open-Source Hardware & Software • Built for Makers Worldwide
      </div>
    </footer>
  );
}
