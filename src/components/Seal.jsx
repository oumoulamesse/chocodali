export default function Seal({ size = 44, className = "" }) {
  return (
    <span
      className={`seal font-display shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.3 }}
    >
      CA
    </span>
  );
}
