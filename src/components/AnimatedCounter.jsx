import { useCounter } from '../hooks/useCounter';

export default function AnimatedCounter({ value, prefix = '', suffix = '', duration = 2200 }) {
  const { count, ref } = useCounter(value, duration);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString('pt-BR')}{suffix}
    </span>
  );
}
