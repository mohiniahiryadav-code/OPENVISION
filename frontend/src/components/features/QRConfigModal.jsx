import { QRCodeSVG } from 'qrcode.react';
import { X, QrCode } from 'lucide-react';

export default function QRConfigModal({ device, onClose }) {
  if (!device) return null;

  const configPayload = JSON.stringify({
    name: device.name,
    board: device.boardType,
    streamUrl: device.streamUrl,
    snapshotUrl: device.snapshotUrl,
    statusUrl: device.statusUrl,
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="ov-card max-w-md w-full p-6 space-y-5 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-ov-muted hover:text-ov-text">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <QrCode className="w-5 h-5 text-[#83E1B1]" />
          <h3 className="font-display font-bold text-lg text-ov-text">QR Device Configuration</h3>
        </div>

        <p className="text-xs text-ov-muted">
          Scan this QR code from a companion mobile device or second workstation on the same Wi-Fi network to import{' '}
          <span className="text-ov-text font-medium">{device.name}</span>.
        </p>

        <div className="flex justify-center p-6 rounded-xl bg-white">
          <QRCodeSVG value={configPayload} size={196} level="M" />
        </div>

        <div className="p-3 rounded-lg bg-ov-surface border border-ov-border text-xs font-mono text-ov-muted break-all">
          {device.streamUrl}
        </div>
      </div>
    </div>
  );
}
