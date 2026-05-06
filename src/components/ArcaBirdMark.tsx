type ArcaBirdMarkProps = {
  className?: string;
};

export default function ArcaBirdMark({ className = 'w-8 h-8' }: ArcaBirdMarkProps) {
  return (
    <img
      src="/images/arca-logo.png"
      alt="Arca"
      className={`${className} object-contain select-none`}
      draggable={false}
    />
  );
}
