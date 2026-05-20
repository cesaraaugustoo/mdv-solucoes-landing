import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-[#2563EB] to-[#123D91] text-white btn-glow hover:from-[#1d4ed8] hover:to-[#0e2d6e]',
  secondary:
    'bg-transparent border-2 border-white/25 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-sm',
  gold:
    'bg-gradient-to-r from-[#D4AF37] to-[#F0D060] text-[#0A1F44] btn-glow-gold hover:from-[#c9a730] hover:to-[#e8c84a] font-extrabold',
  outline:
    'bg-transparent border-2 border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white',
  whatsapp:
    'bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white btn-glow-green hover:from-[#1fbc58] hover:to-[#0e6b5e]',
  ghost:
    'bg-white/10 text-white hover:bg-white/20 border border-white/10',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm gap-1.5 rounded-xl',
  md: 'px-6 py-3 text-base gap-2 rounded-xl',
  lg: 'px-8 py-4 text-lg gap-2.5 rounded-2xl',
  xl: 'px-10 py-5 text-xl gap-3 rounded-2xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  onClick,
  target,
  rel,
  type = 'button',
  disabled = false,
}) {
  const base = [
    'inline-flex items-center justify-center font-semibold',
    'transition-all duration-300 cursor-pointer select-none',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(' ');

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={base}
        whileHover={disabled ? {} : { scale: 1.03, y: -2 }}
        whileTap={disabled ? {} : { scale: 0.97 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={base}
      whileHover={disabled ? {} : { scale: 1.03, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.button>
  );
}
