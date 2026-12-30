interface IconProps {
  path: string;
  strokeWidth?: number;
}

const Icon = ({ path, strokeWidth = 2 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={path} />
  </svg>
);

export const HelpIcon = () => (
  <Icon path="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19M9.3 9.3a2.8 2.8 0 1 1 4 2.6c-.9.5-1.3 1-1.3 2M12 17.2v.1" />
);
export const StatsIcon = () => <Icon path="M5 20v-7M12 20V4M19 20V9" />;
export const LockIcon = () => (
  <Icon path="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" />
);
export const CheckIcon = () => <Icon path="M5 13l5 5L19 7" strokeWidth={3} />;
export const UpIcon = () => (
  <Icon path="M12 20V4M5 11l7-7 7 7" strokeWidth={3} />
);
export const DownIcon = () => (
  <Icon path="M12 4v16M5 13l7 7 7-7" strokeWidth={3} />
);
export const DeleteIcon = () => (
  <Icon path="M8 5h13v14H8l-6-7zM12 9.5l5 5M17 9.5l-5 5" />
);
export const CloseIcon = () => <Icon path="M5 5l14 14M19 5L5 19" />;
export const CoffeeIcon = () => (
  <Icon path="M4 10h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM17 12h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12.5 3v3" />
);

interface LoafProps {
  crust: string;
  shade: string;
  score: string;
  steam: string;
}

const Loaf = ({ crust, shade, score, steam }: LoafProps) => (
  <svg viewBox="0 0 48 48" fill="none" strokeLinecap="round" aria-hidden>
    <path
      d="M16 14q-3-3 0-6t0-6M24 12q-3-3 0-5t0-5M32 14q-3-3 0-6t0-6"
      stroke={steam}
      strokeWidth="2.5"
    />
    <path
      d="M4 38c0-13 9-20 20-20s20 7 20 20c0 5-2 7-6 7H10c-4 0-6-2-6-7z"
      fill={crust}
    />
    <path
      d="M4.2 36c12 4 27.6 4 39.6 0V38c0 5-2 7-6 7H10c-4 0-6-2-6-7z"
      fill={shade}
    />
    <path
      d="M12.5 31l5-6M21.5 31l5-6M30.5 31l5-6"
      stroke={score}
      strokeWidth="3.5"
    />
  </svg>
);

export const PerfectLoaf = () => (
  <Loaf crust="#ffbd3e" shade="#e0902a" score="#fff0c9" steam="#ffe2a3" />
);
export const BurntLoaf = () => (
  <Loaf crust="#4a3328" shade="#30211b" score="#97705d" steam="#b9c6d6" />
);
