import PhotoCollection from '@/components/PhotoCollection';
import PhotoCollectionAdminTools from '@/components/PhotoCollection/AdminTools';
import RelatedCollections from '@/components/PhotoCollection/RelatedCollections';
import {layouts} from '@/components/PhotoCollection/layouts';

interface Props {
    collection: PhotoCollection;
}

const CollectionPage: React.FC<Props> = ({collection}) => (
    <>
        <PhotoCollection
            {...collection}
            linksTo={collection.slug === 'home' ? 'collection' : 'photo'}
        />
        {collection?.relatedCollectionsCollection &&
            collection?.relatedCollectionsCollection?.items?.length > 0 && (
                <RelatedCollections items={collection.relatedCollectionsCollection.items} />
            )}
        {process.env.NEXT_PUBLIC_ADMIN_TOOLS === '1' && (
            <PhotoCollectionAdminTools
                layout={layouts[collection.slug]}
                photos={collection?.photosCollection?.items || []}
            />
        )}
    </>
);

export default CollectionPage;
