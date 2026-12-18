import { GitFork, GitBranch, GitPullRequest, FileCode, Bug, BookOpen, Award } from 'lucide-react';
import CodeBlock from '../components/common/CodeBlock';

export default function ContributePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Open-Source Workflow</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">Contribute to OpenVision</h1>
        <p className="text-sm text-ov-muted mt-1">
          Every PR, CAD model, firmware optimization, and documentation improvement helps make wearable tech open to everyone.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { icon: GitFork, title: '1. Fork the Repository', desc: 'Fork openvision-org/openvision on GitHub to your personal account and clone it locally.' },
          { icon: GitBranch, title: '2. Create a Feature Branch', desc: 'Always branch from main using a descriptive name like feat/esp32-s3-i2s or fix/cors-headers.' },
          { icon: GitPullRequest, title: '3. Submit a Pull Request', desc: 'Push your branch, link any related issue, and include test photos or serial logs for firmware PRs.' },
        ].map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="ov-card p-6 space-y-2.5">
              <Icon className="w-6 h-6 text-[#83E1B1]" />
              <h3 className="font-display font-bold text-lg text-ov-text">{step.title}</h3>
              <p className="text-sm text-ov-muted">{step.desc}</p>
            </div>
          );
        })}
      </div>

      <CodeBlock
        title="Git Contribution Commands"
        language="bash"
        code={`git clone https://github.com/<your-username>/openvision.git
cd openvision
git checkout -b feat/my-smartglasses-feature
git add .
git commit -m "feat: add OLED HUD support for ESP32-CAM"
git push origin feat/my-smartglasses-feature`}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="ov-card p-6 space-y-3">
          <h3 className="font-display font-bold text-lg text-ov-text flex items-center gap-2">
            <FileCode className="w-5 h-5 text-[#83E1B1]" /> Coding Guidelines
          </h3>
          <ul className="text-sm text-ov-muted space-y-2">
            <li>• Keep firmware non-blocking and document pinout changes in headers.</li>
            <li>• Never commit Wi-Fi passwords, API keys, or JWT secrets.</li>
            <li>• Follow modular React components and RESTful Express route conventions.</li>
          </ul>
        </div>

        <div className="ov-card p-6 space-y-3">
          <h3 className="font-display font-bold text-lg text-ov-text flex items-center gap-2">
            <Bug className="w-5 h-5 text-[#83E1B1]" /> Issue & Docs Contributions
          </h3>
          <ul className="text-sm text-ov-muted space-y-2">
            <li>• Report hardware/firmware bugs with board type, Arduino IDE version, and serial logs.</li>
            <li>• Improve beginner tutorials, wiring diagrams, and translations.</li>
            <li>• Earn community badges on the OpenVision Contributor Leaderboard!</li>
          </ul>
        </div>
      </div>

      <div className="ov-card p-6 flex items-center gap-4 border-[#83E1B1]/40">
        <Award className="w-8 h-8 text-[#83E1B1] shrink-0" />
        <div>
          <h4 className="font-display font-bold text-base text-ov-text">Contributor Recognition System</h4>
          <p className="text-sm text-ov-muted">
            Merged PRs, verified hardware builds, and helpful Q&A answers award points and badges displayed on your OpenVision Profile and Leaderboard.
          </p>
        </div>
      </div>
    </div>
  );
}
