import Image from "next/image";

type AvatarProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export default function Avatar({
  src,
  alt,
  width = 240,
  height = 300,
}: AvatarProps) {
  return (
    <div
      className="max-w-full overflow-hidden rounded-lg border border-line bg-card-soft"
      style={{ width, height }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="size-full object-cover"
      />
    </div>
  );
}
