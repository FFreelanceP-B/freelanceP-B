'use client';

export default function SmokeEffect({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      <div className="smoke-element smoke-element-1" style={{ top: '60%', left: '10%' }} />
      <div className="smoke-element smoke-element-2" style={{ top: '40%', right: '15%' }} />
      <div className="smoke-element smoke-element-3" style={{ top: '70%', left: '50%' }} />
      <div className="smoke-element smoke-element-1" style={{ top: '20%', left: '70%', animationDelay: '5s' }} />
      <div className="smoke-element smoke-element-2" style={{ top: '80%', left: '30%', animationDelay: '8s' }} />
    </div>
  );
}
