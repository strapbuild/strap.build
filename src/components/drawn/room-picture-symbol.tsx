export const roomPictureId = 'drawn-room-picture';

const wallGradientId = 'drawn-room-picture-wall';
const lightGradientId = 'drawn-room-picture-light';

/**
 * The room scene used as a picture inside drawn screens, as one SVG symbol with its own fills and gradients.
 * This file is the only place in `src` where raw colours are allowed, and only for this picture.
 */
export function RoomPictureSymbol() {
  return (
    <>
      <defs>
        <linearGradient id={wallGradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EAF1FD" />
          <stop offset="1" stopColor="#D6E2F7" />
        </linearGradient>
        <linearGradient id={lightGradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <symbol id={roomPictureId} viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
        <rect width="320" height="200" fill={`url(#${wallGradientId})`} />
        <rect y="148" width="320" height="52" fill="#C8D7F2" />
        <rect x="30" y="26" width="104" height="96" rx="6" fill="#F8FBFF" />
        <path d="M82 26v96M30 74h104" stroke="#D3DFF4" strokeWidth="3" />
        <path d="M30 122h104l40 26H-6z" fill={`url(#${lightGradientId})`} opacity="0.7" />
        <rect x="214" y="30" width="78" height="54" rx="4" fill="#FFFFFF" stroke="#C3D3F0" strokeWidth="2" />
        <path d="M226 46h40M226 56h52M226 66h28" stroke="#9DB9EE" strokeWidth="3" strokeLinecap="round" />
        <path d="M200 0v46" stroke="#28324A" strokeWidth="1.5" />
        <path d="M186 58a14 12 0 0 1 28 0z" fill="#0B1324" />
        <ellipse cx="200" cy="64" rx="26" ry="8" fill="#FFFFFF" opacity="0.55" />
        <rect x="158" y="104" width="22" height="34" rx="7" fill="#9DB9EE" />
        <rect x="232" y="104" width="22" height="34" rx="7" fill="#9DB9EE" />
        <rect x="140" y="122" width="134" height="9" rx="3" fill="#0D4ABC" />
        <rect x="150" y="131" width="6" height="30" fill="#093A96" />
        <rect x="258" y="131" width="6" height="30" fill="#093A96" />
        <rect x="290" y="128" width="18" height="24" rx="3" fill="#2F6BDB" />
        <ellipse cx="292" cy="118" rx="9" ry="15" fill="#5F8CE0" />
        <ellipse cx="306" cy="114" rx="8" ry="16" fill="#3E73D6" />
      </symbol>
    </>
  );
}
