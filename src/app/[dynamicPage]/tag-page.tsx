import PhotoCollectionAdminTools from '@/components/PhotoCollection/AdminTools';
import {ContentSection} from '@/components/PhotoCollection/Blocks';
import PhotoMasonry from '@/components/PhotoCollection/Masonry';
import MorePhotos from '@/components/PhotoCollection/MorePhotos';
import TagLayout from '@/components/PhotoCollection/TagLayout';
import {tagLayouts} from '@/components/PhotoCollection/layouts';
import AllTagsList from '@/components/SiteMenu/AllTagsList';
import Container from '@/components/UI/Container';
import {fetchAllPhotosForTag, fetchAllTags} from '@/utils/contentful';

interface Props {
    pageSlug: string;
    tagSlug: string;
}

const TagPage: React.FC<Props> = async ({pageSlug, tagSlug}) => {
    const [allTags, {contentSection, photos, tag}] = await Promise.all([
        fetchAllTags(),
        fetchAllPhotosForTag(tagSlug)
    ]);

    if (!photos?.length || !tag) {
        return null;
    }

    const layout = tagLayouts[pageSlug];
    const layoutSlugs = new Set(layout?.flatMap(block => block.photos ?? []));
    const remaining = (photos as Photo[]).filter(photo => !layoutSlugs.has(photo.slug));

    return (
        <>
            {layout ? (
                <>
                    <TagLayout
                        contentSection={contentSection}
                        layout={layout}
                        photos={photos as Photo[]}
                    />
                    {remaining.length > 0 && <MorePhotos photos={remaining} />}
                </>
            ) : (
                <PhotoMasonry items={photos} />
            )}
            <Container className="my-10 space-y-10 lg:my-20">
                {/* a layout places the content section among its rows */}
                {!layout && contentSection && <ContentSection {...contentSection} />}
                {allTags?.length > 0 && <AllTagsList items={allTags} />}
            </Container>
            {layout && process.env.NEXT_PUBLIC_ADMIN_TOOLS === '1' && (
                <PhotoCollectionAdminTools
                    keyBy="slug"
                    layout={layout}
                    photos={photos as Photo[]}
                />
            )}
        </>
    );
};

export default TagPage;
