'use client';

import {Masonry} from 'react-plock';
import PhotoThumbnail from '@/components/PhotoCollection/Thumbnail';

interface Props {
    items: Photo[];
}

const PhotoMasonry: React.FC<Props> = ({items}) => (
    <div className="animate-in fade-in fill-mode-backwards mx-4 min-h-screen delay-100 duration-1000 md:mx-8">
        <Masonry
            className="mx-auto grid w-full max-w-440 [&_div,&_span,&>div]:h-auto!"
            data-testid="masonry"
            items={items}
            config={{
                columns: [2, 2, 3, 4],
                gap: [16, 16, 16, 24],
                media: [640, 768, 1024, 1280],
                useBalancedLayout: true
            }}
            render={(item, index) => (
                <PhotoThumbnail
                    alt={item.alt}
                    base64={item.base64}
                    id={item.sys?.id}
                    path={item.collection ? `/${item.collection}#${item.slug}` : ''}
                    sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    slug={''}
                    title={item.title}
                    thumbnail={item.thumbnail}
                />
            )}
        />
    </div>
);

export default PhotoMasonry;
