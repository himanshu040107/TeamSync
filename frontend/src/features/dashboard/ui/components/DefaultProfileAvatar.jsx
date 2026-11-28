const DefaultProfileAvatar = ({ className = "size-9" }) => (
  <svg
    viewBox="0 0 100 100"
    role="img"
    aria-label="Default profile avatar"
    className={`${className} overflow-hidden rounded-full`}
  >
    <circle cx="50" cy="50" r="50" fill="#a8a8a8" />
    <circle cx="50" cy="38" r="17" fill="#f5f5f5" />
    <path
      d="M17 100c2-22 15-38 33-38s31 16 33 38H17Z"
      fill="#f5f5f5"
    />
  </svg>
);

export default DefaultProfileAvatar;
