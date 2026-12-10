'use client';

import type {PhotoSlotComponentType, PhotoSlotProps} from '@/types/photo-blocks';
import PhotoCollectionBlocks, {ContentSection as ContentSectionBlock} from './Blocks';
import PhotoThumbnail from './Thumbnail';
import type {TagLayoutBlock} from './layouts';

interface SlotProps extends PhotoSlotProps {
    photos: Photo[];
}

const TagPhoto: React.FC<SlotProps> = ({blockPhotos, columnSize, fillContainer, index, photos}) => {
    const photo = photos[blockPhotos[index]];
    if (!photo) return null;

    return (
        <PhotoThumbnail
            alt={photo.alt}
            base64={photo.base64}
            columnSize={columnSize}
            fill={fillContainer}
            id={photo.sys?.id}
            linksTo="collection"
            // the same links as the grid: to the photo's place in its collection
            path={photo.collection ? `/${photo.collection}#${photo.slug}` : ''}
            priority={blockPhotos[index] === 0}
            slug=""
            thumbnail={photo.thumbnail}
            title={photo.title}
        />
    );
};

interface Props {
    contentSection?: ContentSection | null;
    layout: TagLayoutBlock[];
    photos: Photo[];
}

const TagLayout: React.FC<Props> = ({contentSection, layout, photos}) => (
    <div className="animate-in fade-in fill-mode-backwards mx-4 delay-100 duration-1000 md:mx-8">
        <PhotoCollectionBlocks
            blocks={layout.map(block => ({
                ...block,
                photos: block.photos?.map(slug => photos.findIndex(photo => photo.slug === slug))
            }))}
            photoSlotProps={{photos}}
            PhotoSlot={TagPhoto as unknown as PhotoSlotComponentType}
            renderSection={() => contentSection && <ContentSectionBlock {...contentSection} />}
        />
    </div>
);

export default TagLayout;
