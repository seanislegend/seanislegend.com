import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import config from '@/utils/config';
import {fetchAllCollections, fetchAllEditorialPages, fetchAllTags} from '@/utils/contentful';
import {
    getBreadcrumbJsonLd,
    getCollectionSeo,
    getEditorialSeo,
    getPhotoAlbumJsonLd,
    jsonLdScriptProps
} from '@/utils/helpers';
import {resolvePageData} from '@/utils/pageResolver';
import CollectionPage from './collection-page';
import EditorialPage from './editorial-page';
import TagPage from './tag-page';

interface Props {
    params: Promise<{dynamicPage: string}>;
}

const DynamicPage: React.FC<Props> = async ({params}) => {
    const allParams = await params;
    const pageData = await resolvePageData(allParams.dynamicPage);

    if (pageData.type === 'not-found') {
        notFound();
    } else if (pageData.type === 'collection') {
        if (pageData.collection.isTagPage) {
            // the tag itself differs from the collection slug. we can get the tag via
            // the collection's tags list
            const tag = pageData.tag;
            if (!tag) {
                notFound();
            }

            const tagBreadcrumbJsonLd = getBreadcrumbJsonLd([
                {name: 'Categories', path: '/categories'},
                {
                    name: pageData.collection.pageTitle || pageData.collection.title,
                    path: `/${allParams.dynamicPage}`
                }
            ]);
            return (
                <>
                    <script {...jsonLdScriptProps(tagBreadcrumbJsonLd)} />
                    <TagPage pageSlug={allParams.dynamicPage} tagSlug={tag.slug} />
                </>
            );
        }

        const photoAlbumJsonLd = getPhotoAlbumJsonLd(pageData.collection);
        const breadcrumbJsonLd =
            pageData.collection.slug !== 'home' &&
            getBreadcrumbJsonLd([
                {
                    name: pageData.collection.pageTitle || pageData.collection.title,
                    path: `/${pageData.collection.slug}`
                }
            ]);
        return (
            <>
                <script {...jsonLdScriptProps(photoAlbumJsonLd)} />
                {breadcrumbJsonLd && <script {...jsonLdScriptProps(breadcrumbJsonLd)} />}
                <CollectionPage collection={pageData.collection} />
            </>
        );
    } else if (pageData.type === 'editorial') {
        const tags = await fetchAllTags();
        const breadcrumbJsonLd = getBreadcrumbJsonLd([
            {
                name: pageData.editorial.pageTitle || pageData.editorial.title,
                path: `/${pageData.editorial.slug}`
            }
        ]);
        return (
            <>
                <script {...jsonLdScriptProps(breadcrumbJsonLd)} />
                <EditorialPage editorial={pageData.editorial} tags={tags ?? []} />
            </>
        );
    }

    // fallback - should not reach here
    notFound();
};

export const generateStaticParams = async () => {
    const [allTags, allCollections, allEditorialPages] = await Promise.all([
        fetchAllTags(),
        fetchAllCollections(),
        fetchAllEditorialPages()
    ]);
    const allParams: Record<string, string>[] = [];

    if (allCollections) {
        allCollections.forEach(collection => {
            allParams.push({dynamicPage: collection.slug});
        });
    }
    if (allTags) {
        allTags.forEach(tag => {
            allParams.push({dynamicPage: `${tag.slug}-photography`});
        });
    }
    if (allEditorialPages) {
        allEditorialPages.forEach(editorial => {
            allParams.push({dynamicPage: editorial.slug});
        });
    }

    return allParams;
};

export const generateMetadata = async ({params}: Props): Promise<Metadata | null> => {
    const allParams = await params;
    const pageData = await resolvePageData(allParams.dynamicPage);

    if (pageData.type === 'collection') {
        const collectionSeo = getCollectionSeo(pageData.collection);
        // collections have a generated opengraph-image, which the default image would
        // override. the homepage keeps the branded default
        const {images: _defaultImages, ...defaultOpenGraph} = config.seo.openGraph;
        const openGraph =
            pageData.collection.slug === 'home' ? config.seo.openGraph : defaultOpenGraph;
        return {
            ...config.seo,
            ...collectionSeo,
            openGraph: {...openGraph, ...collectionSeo.openGraph}
        };
    } else if (pageData.type === 'editorial') {
        const editorialSeo = getEditorialSeo(pageData.editorial);
        return {
            ...config.seo,
            ...editorialSeo,
            openGraph: {...config.seo.openGraph, ...editorialSeo.openGraph}
        };
    }

    return null;
};

export default DynamicPage;
