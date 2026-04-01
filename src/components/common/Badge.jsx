import './Badge.css';

export default function Badge({ children, color, variant = 'filled', size = 'sm', className = '' }) {
  const style = color ? {
    '--badge-color': color,
    '--badge-bg': `${color}18`,
  } : {};

  return (
    <span
      className={`badge badge--${variant} badge--${size} ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}
