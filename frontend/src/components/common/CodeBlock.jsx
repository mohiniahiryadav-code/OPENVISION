import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CodeBlock({ code, language = 'cpp', title }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-ov-border bg-[#070B0A]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0F1715] border-b border-ov-border">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#83E1B1]/70" />
          <span className="text-xs font-mono text-[#9BAAA3] uppercase">{title || language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs text-[#9BAAA3] hover:text-[#83E1B1] transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#83E1B1]" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono text-[#F4F7F5] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
