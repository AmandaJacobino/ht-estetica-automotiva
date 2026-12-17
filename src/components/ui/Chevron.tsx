export function Chevron({ direction }: { direction: 'previous' | 'next' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === 'previous' ? 'M14 4l-7 7 7 7' : 'M8 4l7 7-7 7'} />
    </svg>
  );
}
