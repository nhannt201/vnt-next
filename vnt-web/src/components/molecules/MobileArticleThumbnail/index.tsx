import Image from 'next/image';

interface MobileArticleThumbnailProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

function MobileArticleThumbnail({
  src,
  alt,
  width = 390,
  height = 220,
  priority = true,
}: MobileArticleThumbnailProps) {
  return (
    <div className="w-full">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="w-full h-auto"
        priority={priority}
        sizes="100vw"
      />
    </div>
  );
}

export default MobileArticleThumbnail;
