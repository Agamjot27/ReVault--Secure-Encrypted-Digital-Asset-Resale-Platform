import './GradientText.css';

export default function GradientText({
  children,
  className = '',
  colors = ['#5227FF', '#FF9FFC', '#B497CF'],
  animationSpeed = 8,
  showBorder = false,
  direction = 'horizontal',
  pauseOnHover = false,
  yoyo = true
}) {
  const gradientAngle =
    direction === 'horizontal'
      ? 'to right'
      : direction === 'vertical'
        ? 'to bottom'
        : 'to bottom right';

  const gradientColors = [...colors, colors[0]].join(', ');
  const backgroundSize =
    direction === 'horizontal'
      ? '300% 100%'
      : direction === 'vertical'
        ? '100% 300%'
        : '300% 300%';

  const style = {
    '--gradient-angle': gradientAngle,
    '--gradient-colors': gradientColors,
    '--gradient-size': backgroundSize,
    '--gradient-duration': `${animationSpeed}s`,
    '--gradient-direction': yoyo ? 'alternate' : 'normal'
  };

  return (
    <span
      className={`animated-gradient-text ${showBorder ? 'with-border' : ''} ${
        pauseOnHover ? 'pause-on-hover' : ''
      } ${className}`}
      style={style}
    >
      {showBorder && <span className="gradient-overlay" />}
      <span className="text-content">{children}</span>
    </span>
  );
}
