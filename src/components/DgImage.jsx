export function DgImage({ src, alt = '', label, tag, aspect = '3/4', tone = true, lighten = false, style = {} }) {
  const cls = [
    'dg-img-wrap',
    !tone && 'no-tone',
    lighten && 'lighten',
  ].filter(Boolean).join(' ');

  return (
    <div className={cls} style={{ aspectRatio: aspect, ...style }}>
      <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" />
      {label && <div className="dg-img-label">◍ {label}</div>}
      {tag && <div className="dg-img-tag">{tag}</div>}
    </div>
  );
}
