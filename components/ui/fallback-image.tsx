import Image, { ImageProps } from "next/image";
import { useState } from "react";

type FallbackImageProps = Omit<ImageProps, "src"> & {
  src: string;
  fallback?: string;
};

export function FallbackImage({ src, fallback = "/file.svg", alt, ...props }: FallbackImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    // `key` ensures Image re-renders when `currentSrc` changes
    <Image
      key={currentSrc}
      src={currentSrc}
      alt={alt as string}
      onError={() => setCurrentSrc(fallback)}
      {...props}
    />
  );
}

export default FallbackImage;
