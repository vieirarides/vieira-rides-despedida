export function KatuEmblem({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="24" cy="24" r="22.5" stroke="#6AA392" strokeWidth="1.25" />
      <path
        d="M24 35V14.5"
        stroke="#3D6B5E"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M24 22.5C24 16.8 28.4 12.5 33.8 12.5C33.8 18 29.4 22.5 24 22.5Z"
        stroke="#3D6B5E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M24 27.5C24 21.8 19.6 17.5 14.2 17.5C14.2 23 18.6 27.5 24 27.5Z"
        stroke="#3D6B5E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M24 15.5C24 12.5 25.8 10 28.4 9"
        stroke="#6AA392"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
