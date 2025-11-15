import { motion } from 'framer-motion';
import { clsx } from 'clsx';

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function SecureButton({ children, className }: Props) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ y: 0 }}
      className={clsx(
        'relative inline-flex items-center justify-center rounded-full px-6 py-3',
        'bg-gradient-to-b from-base-800 to-base-900 text-base-100',
        'ring-1 ring-white/10 shadow-soft-card',
        'transition-colors hover:from-base-700 hover:to-base-900',
        className
      )}
    >
      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400/20 to-sky-300/0" />
      <span className="relative flex items-center gap-2">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="opacity-80">
          <path d="M7 10V7a5 5 0 0110 0v3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-medium tracking-wide">{children}</span>
      </span>
    </motion.button>
  );
}
