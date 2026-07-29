export default function PhotoTile({ label, src, style }) {
  if (src) {
    return (
      <img
        src={src}
        alt={label || ''}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', ...style }}
      />
    )
  }

  return (
    <div className="mhf-photo-ph" style={style}>
      {label}
    </div>
  )
}
