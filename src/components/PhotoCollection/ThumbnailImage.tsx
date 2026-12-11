import clsx from 'clsx';
import Image from 'next/image';

type ThumbnailPhoto = Pick<Photo['thumbnail'], 'height' | 'width' | 'url'>;
interface Props extends ThumbnailPhoto {
    alt?: string;
    base64?: string;
    className?: string;
    columnSize?: number;
    fill?: boolean;
    id?: string;
    loading?: 'eager' | 'lazy';
    priority?: boolean;
    sizes?: string;
}

// landscape photos use the first class, portrait photos the second
const photoRatios = [
    {ratio: 3 / 2, classes: ['aspect-3/2', 'aspect-2/3']},
    {ratio: 4 / 3, classes: ['aspect-4/3', 'aspect-3/4']},
    {ratio: 5 / 4, classes: ['aspect-5/4', 'aspect-4/5']}
];

// the supported ratio closest to the photo's own, or 3:2 if none are close
const getPhotoRatio = (width: number, height: number) => {
    const ratio = Math.max(width, height) / Math.min(width, height);
    const closest = photoRatios.reduce((a, b) =>
        Math.abs(b.ratio - ratio) < Math.abs(a.ratio - ratio) ? b : a
    );

    return Math.abs(closest.ratio - ratio) < 0.1 ? closest : photoRatios[0];
};

const ThumbnailImage: React.FC<Props> = ({
    alt,
    base64,
    className,
    columnSize,
    fill,
    height,
    id,
    loading = 'lazy',
    priority,
    sizes,
    width,
    url
}) => {
    // calculate the scaling factor based on 12-column grid
    const imageHeight = columnSize ? Math.floor(height * (columnSize / 12)) : height;
    const imageWidth = columnSize ? Math.floor(width * (columnSize / 12)) : width;
    const photoRatio = getPhotoRatio(width, height);
    const isDefaultRatio = photoRatio === photoRatios[0];
    const derivedSizes =
        sizes ??
        (columnSize
            ? `(max-width: 768px) 100vw, ${Math.max(Math.round((columnSize / 12) * 100), 10)}vw`
            : '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 17vw');

    return (
        <span
            className={clsx(
                'relative z-20 block min-h-[50px] overflow-hidden rounded-xs group-focus:outline-hidden',
                {
                    'h-full': fill,
                    'h-full bg-[#000] object-cover': isDefaultRatio,
                    'flex items-center justify-center': !isDefaultRatio
                },
                photoRatio.classes[width >= height ? 0 : 1],
                className
            )}
            id={id}
        >
            <Image
                alt={alt || ''}
                blurDataURL={base64 || ''}
                className={clsx({
                    'h-full w-auto max-w-none object-contain object-center': !isDefaultRatio,
                    'w-full': isDefaultRatio
                })}
                data-testid="photo-image"
                fill={fill}
                placeholder={base64 ? 'blur' : 'empty'}
                loading={priority ? undefined : loading}
                priority={priority}
                quality={80}
                sizes={derivedSizes}
                src={url}
                {...(fill ? {} : {height: imageHeight, width: imageWidth})}
            />
        </span>
    );
};

export default ThumbnailImage;
