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
  width = 224,
  height = 280,
}: AvatarProps) {
  return (
    <div className="max-w-full overflow-hidden bg-line" style={{ width, height }}>
      {/* Grayscale supaya foto ikut monokrom */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="size-full object-cover"
        style={{ filter: "grayscale(1)" }}
      />
    </div>
  );
}
