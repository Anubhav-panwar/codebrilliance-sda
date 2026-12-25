interface ServiceIllustrationProps {
  id: string;
  image?: string;
  title?: string;
  accent?: string;
}

export function ServiceIllustration({
  image,
  title = 'CodeBrilliance Service Preview',
  accent = '#264BFF',
}: ServiceIllustrationProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#111113]/10 bg-[#111113]">
      {image ? (
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center"
          style={{ backgroundColor: accent }}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111113]/35 via-transparent to-transparent" />
    </div>
  );
}
