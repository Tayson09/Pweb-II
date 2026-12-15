import './Avatar.css';

export function Avatar({ initials, size = 32, src }: { initials: string; size?: number; src?: string }) {
  if (src) {
    return (
      <img
        className="avatar avatar--img"
        src={src}
        alt={initials}
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}
    >
      {initials}
    </span>
  );
}
