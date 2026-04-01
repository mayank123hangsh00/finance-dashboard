import './Card.css';

export default function Card({ children, className = '', variant = 'default', hover = false, glow = false, onClick, style }) {
  const classes = [
    'card',
    `card--${variant}`,
    hover && 'card--hover',
    glow && 'card--glow',
    onClick && 'card--clickable',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} onClick={onClick} style={style}>
      {children}
    </div>
  );
}
