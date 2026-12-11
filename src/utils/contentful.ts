import {cache} from 'react';
import {cacheLife, cacheTag} from 'next/cache';

export const fetchContent = cache(async (query: string, preview: boolean = false) => {
    try {
        const data = await fetch(
            `https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFUL_SPACE_ID}/environments/${process.env.CONTENTFUL_ENVIRONMENT_ID}`,
            {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${
                        preview
                            ? process.env.CONTENTFUL_PREVIEW_API_KEY
                            : process.env.CONTENTFUL_DELIVERY_API_KEY
                    }`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({query})
            }
        );
        const response = await data.json();

        if (!data.ok || (response.errors && !response.data)) {
            console.error(
                'contentful fetchContent:',
                data.status,
                JSON.stringify(response.errors ?? response)
            );
            throw new Error('Contentful query failed');
        }

        // Contentful can return partial errors (e.g. UNRESOLVABLE_LINK, when a linked
        // entry is a draft or unpublished) alongside otherwise valid data, nulling out
        // just the unresolvable items. Log these but don't fail the whole request.
        if (response.errors) {
            console.warn(
                'contentful fetchContent: partial errors',
                JSON.stringify(response.errors)
            );
        }

        return response;
    } catch (error) {
        console.error('contentful fetchContent:', error);
        throw new Error('Could not fetch data from Contentful!');
    }
});

const sortPhotos = (collection: PhotoCollection) => {
    const order = collection.photoSort || 'asc';

    return order === 'asc'
        ? collection.photosCollection.items
        : collection.photosCollection.items.toReversed();
};

const addLinkedFromCollection = (items: any[]) => {
    const formattedCollection = items
        .filter(photo => !!photo)
        .map(photo => {
            // If there is only one linked collection then this photo is not
            // featured on the home or category collection pages.
            if (photo?.linkedFrom?.collectionCollection?.items?.length > 1) {
                const categoryPages = ['home', 'street', 'travel', 'beer'];
                const filteredCollection = photo.linkedFrom.collectionCollection.items.find(
                    (item: any) => !categoryPages.includes(item?.slug)
                );

                // In the case that the photo is featured on the home page only, it will
                // not return a filtered collection
                if (filteredCollection) {
                    return {
                        ...photo,
                        collection: filteredCollection?.slug
                    };
                }
            }

            return photo;
        });

    return formattedCollection;
};

const getFormattedCollection = (collection: any) => {
    // Sort photos by the order defined by the collection
    const sortedPhotos = sortPhotos(collection);

    // We want photos to link to their intended parent collection if
    // that collection is home or a category page.
    const formattedPhotos = addLinkedFromCollection(sortedPhotos);

    return formattedPhotos;
};

export const fetchEditorialPage = async (slug: string) => {
    'use cache';
    cacheTag('contentful', `editorial:${slug}`);
    cacheLife('days');

    const query = `query {
        editorialCollection(where: {slug: "${slug}"}, limit: 1) {
            items {
                title
                slug
                metaTitle
                metaDescription
                pageTitle
                content
                ctaLabel
                ctaUrl
                isGenericPage
                openGraphImage: photo {
                    url(transform: {width: 1000})
                }
                photo {
                    height
                    url(transform: {format: WEBP, width: 1000})
                    width
                }
                photosCollection {
                    items {
                        photo {
                            height
                            url(transform: {format: WEBP, width: 1000})
                            width
                        }
                    }
                }
                photoNote
                contentSectionsCollection(limit: 10) {
                    items {
                        id  
                        content
                        ctaLabel
                        ctaUrl
                        secondaryCtaLabel
                        secondaryCtaUrl
                        theme
                        title
                        photoGrid {
                            photosCollection {
                                items {
                                    label
                                    photo {
                                        alt
                                        linkedFrom {
                                            collectionCollection(limit: 3) {
                                                items {
                                                    title
                                                    slug
                                                }
                                            }
                                        }
                                        photo {
                                            height
                                            url(transform: {width: 600})
                                            width
                                        }
                                        slug
                                    }
                                    url
                                }
                            }
                        }
                    }
                }
            }
        }
    }`;
    const response: any = await fetchContent(query);

    return response.data?.editorialCollection?.items?.[0] || null;
};

export const fetchAllEditorialPages = async (
    preview: boolean = false
): Promise<Editorial[] | null> => {
    'use cache';
    cacheTag('contentful', 'editorials');
    cacheLife('days');

    const query = `query {
        editorialCollection(
            limit: 50,
            order: [sys_publishedAt_DESC],
            preview: ${preview ? 'true' : 'false'},
            where: {isGenericPage: true}
        ) {
            items {
                title
                slug
                pageTitle
                metaTitle
                metaDescription
                sys {
                    publishedAt
                    firstPublishedAt
                }
            }
        }
    }`;
    const response: any = await fetchContent(query, preview);

    return response.data?.editorialCollection?.items || null;
};

export const fetchLinksPage = async () => {
    'use cache';
    cacheTag('contentful', 'links');
    cacheLife('days');

    const query = `query {
        linksPageCollection(limit: 1, order: [sys_publishedAt_DESC]) {
            items {
                text
                title
                linksCollection {
                    items {
                        ...on Link {
                            type: __typename
                            thumbnail: photo {
                                height
                                width
                                url(transform: {format: WEBP, width: 800})
                            }
                            text
                            title
                            url
                            sys {
                                publishedAt
                            }   
                        }
                    }
                }
            }
        }
    }`;
    const response: any = await fetchContent(query);

    return response.data?.linksPageCollection?.items?.[0] || null;
};

const isWithinDateRange = (date: string | undefined, range: number) => {
    if (!date) return false;

    const dateToCheck = new Date(date);
    const currentDate = new Date();
    const rangeMonthsAgo = new Date(currentDate);
    rangeMonthsAgo.setMonth(currentDate.getMonth() - range);

    return dateToCheck >= rangeMonthsAgo && dateToCheck <= currentDate;
};

const getBadgeForCollection = (item: PhotoCollection) => {
    const isNew = isWithinDateRange(item?.sys?.firstPublishedAt, 4);
    const isUpdated = isWithinDateRange(item?.sys?.publishedAt, 1);
    let badge = null;

    if (isNew) {
        badge = 'New';
    } else if (isUpdated) {
        // badge = 'Updated';
    }

    return badge;
};

export const fetchCollectionNavigation = async (preview: boolean = false): Promise<Link[]> => {
    if (preview) return fetchCollectionNavigationData(true);
    return fetchCollectionNavigationCached();
};

const fetchCollectionNavigationCached = async (): Promise<Link[]> => {
    'use cache';
    cacheTag('contentful', 'navigation', 'collections');
    cacheLife('days');

    return fetchCollectionNavigationData(false);
};

const fetchCollectionNavigationData = async (preview: boolean): Promise<Link[]> => {
    const query = `query {
        collectionNavigationCollection(
            limit: 1,
            order: [sys_publishedAt_DESC],
            preview: ${preview ? 'true' : 'false'}
        ) {
            items {
                collectionsCollection {
                    items {
                        title
                        slug
                        pageTitle
                        category
                        workType
                        sys {
                            publishedAt
                            firstPublishedAt
                        }
                        photosCollection(
                            preview: ${preview ? 'true' : 'false'},
                            where: {isFeatured:true},
                            limit: 1
                        ) {
                            items {
                                alt
                                base64
                                thumbnail: photo {
                                    height
                                    width
                                    url(transform: {format: WEBP, width: 800})
                                }
                            }
                        }
                    }
                }
            }
        }
    }`;
    const response: any = await fetchContent(query, preview);
    const items =
        response?.data?.collectionNavigationCollection?.items?.[0]?.collectionsCollection?.items
            ?.filter((item: PhotoCollection) => !!item?.slug)
            ?.map((item: PhotoCollection) => {
                const photo = item?.photosCollection?.items?.[0];
                const badge = getBadgeForCollection(item);

                return {
                    badge,
                    isFeatured: !!photo,
                    photo,
                    published: item?.sys?.publishedAt,
                    pageTitle: item?.pageTitle ?? item?.title,
                    title: item.title,
                    url: `/${item.slug}`,
                    workType: item?.workType === 'commercial' ? 'commercial' : 'personal'
                };
            });

    return items || [];
};

export const fetchAllCollections = async (
    preview: boolean = false
): Promise<PhotoCollection[] | null> => {
    if (preview) return fetchAllCollectionsData(true);
    return fetchAllCollectionsCached();
};

const fetchAllCollectionsCached = async (): Promise<PhotoCollection[] | null> => {
    'use cache';
    cacheTag('contentful', 'collections');
    cacheLife('days');

    return fetchAllCollectionsData(false);
};

const fetchAllCollectionsData = async (preview: boolean): Promise<PhotoCollection[] | null> => {
    // NB: We will need to batch fetch collections.
    // Because of the nesting involved with this query, Contentful errors because of
    // the max complexity allowed. Once we exceed this limit we will need to write the
    // batch multiple requests.
    const query = `query {
        collectionCollection(
            limit: 35,
            order: [date_DESC],
            preview: ${preview ? 'true' : 'false'},
            where: {category_not: "", isTagPage_not: true}
        ) {
            items {
                title
                slug
                pageTitle
                category
                workType
                ctaLabel
                ctaUrl
                isFeatured
                isTagPage
                showDescription
                description
                photoSort
                sys {
                    publishedAt
                    firstPublishedAt
                }
                photosCollection(limit: 50, where: {isFeatured: true}) {
                    items {
                        linkedFrom {
                            collectionCollection(limit: 3) {
                                items {
                                    title
                                    slug
                                }
                            }
                        }
                        title
                        slug
                        location
                        url
                        thumbnail: photo {
                            height
                            width
                            url(transform: {format: WEBP, width: 800})
                        }
                        alt
                        base64
                    }
                }
                sys {
                    published: firstPublishedAt
                }
            }
        }
    }`;
    const response: any = await fetchContent(query, preview);

    if (response.data?.collectionCollection?.items) {
        const formattedCollections = response.data.collectionCollection.items.map(
            (collection: any) => {
                const collectionPhotos = getFormattedCollection(collection);
                const badge = getBadgeForCollection(collection);

                return {
                    ...collection,
                    badge,
                    photosCollection: {
                        items: collectionPhotos
                    }
                };
            }
        );

        return formattedCollections;
    }

    return null;
};

export const fetchCollection = async (
    slug: string,
    preview: boolean = false
): Promise<PhotoCollection | null> => {
    if (preview) return fetchCollectionData(slug, true);
    return fetchCollectionCached(slug);
};

const fetchCollectionCached = async (slug: string): Promise<PhotoCollection | null> => {
    'use cache';
    cacheTag('contentful', `collection:${slug}`);
    cacheLife('days');

    return fetchCollectionData(slug, false);
};

const fetchCollectionData = async (
    slug: string,
    preview: boolean
): Promise<PhotoCollection | null> => {
    // This call is used by both page ISR where we know the content slug and
    // in revalidation calls, where we only know the entry ID.
    const query = `query {
        collectionCollection(
            limit: 1,
            preview: ${preview ? 'true' : 'false'},
            where: {OR: [{slug: "${slug}"}, {sys: {id: "${slug}"}}]}
        ) {
            items {
                title
                slug
                metaTitle
                metaDescription
                category
                ctaLabel
                ctaUrl
                layoutType
                customHeader
                customTheme
                description
                isFeatured
                isTagPage
                showDescription
                pageTitle
                photoSort
                photosCollection(limit: 160) {
                    items {
                        linkedFrom {
                            collectionCollection(limit: 5) {
                                items {
                                    title
                                    slug
                                }
                            }
                        }
                        title
                        slug
                        description
                        location
                        date
                        url
                        urlLabel
                        instagramUrl
                        instagramLabel
                        hero: photo {
                            height
                            width
                            url(transform: {format: WEBP, width: 2000})
                        }
                        fullSize: photo {
                            description
                            height
                            width
                            url(transform: {format: WEBP, width: 1800})
                        }
                        thumbnail: photo {
                            description
                            height
                            width
                            url(transform: {format: WEBP, width: 1600})
                        }
                        alt
                        base64
                        sys {
                            id
                        }
                    }
                }
                relatedCollectionsCollection(limit: 4) {
                    items {
                        title
                        slug
                        pageTitle
                        photosCollection(limit: 1, where: {isFeatured: true}) {
                            items {
                                alt
                                base64
                                thumbnail: photo {
                                    height  
                                    url(transform: {format: WEBP, width: 800})
                                    width
                                }
                            }
                        }
                        sys {
                            publishedAt
                            firstPublishedAt
                        }
                    }
                }
                contentSectionsCollection {
                    items {
                        content
                        ctaLabel
                        ctaUrl
                        id
                        secondaryCtaLabel
                        secondaryCtaUrl
                        theme
                        title 
                    }
                }
                tagsCollection {
                    items {
                        name
                        slug
                    }
                }
                metaPhotosCollection {
                    items {
                        photo {
                            height
                            width
                            url(transform: {format: WEBP, width: 800})
                        }
                    }
                }
                sys {
                    publishedAt
                    firstPublishedAt
                }
            }
        }
    }`;
    const response: any = await fetchContent(query, preview);

    if (response?.data?.collectionCollection?.items?.length > 0) {
        const collection = response.data.collectionCollection.items[0];
        const collectionPhotos = getFormattedCollection(collection);

        return {
            ...collection,
            relatedCollectionsCollection: {
                items:
                    collection.relatedCollectionsCollection?.items?.map((item: any) => ({
                        ...item,
                        badge: getBadgeForCollection(item)
                    })) ?? []
            },
            photosCollection: {
                items: collectionPhotos
            }
        };
    }

    return null;
};

export const fetchCollectionsForSitemap = async () => {
    'use cache';
    cacheTag('contentful', 'collections');
    cacheLife('days');

    const query = `query {
        collectionCollection(where: {category_not: ""}, limit: 50) {
            items {
                title
                slug
                isFeatured
                photosCollection(limit: 50) {
                    items {
                        title
                        slug
                        url
                        thumbnail: photo {
                            url(transform: {format: WEBP, width: 800})
                        }
                        fullSize: photo {
                            url(transform: {width: 1600})
                        }
                        sys {
                            publishedAt
                            firstPublishedAt
                        }
                    }
                }
                sys {
                    publishedAt
                    firstPublishedAt
                }
            }
        }
    }`;
    const response: any = await fetchContent(query);

    return response.data?.collectionCollection?.items;
};

const fetchAllTagsData = async () => {
    const query = `query {
        tagCollection(limit: 100, order: [name_ASC]) {
            items {
                description
                name
                slug
            }
        }
    }`;
    const response: any = await fetchContent(query);
    return response.data?.tagCollection?.items as Tag[];
};

export const fetchAllTags = async () => {
    'use cache';
    cacheTag('contentful', 'tags');
    cacheLife('days');

    return fetchAllTagsData();
};

// next.config.ts evaluates redirects outside of a request/render scope, where the
// `use cache` directive is unavailable. It must use this uncached variant.
export const fetchAllTagsUncached = fetchAllTagsData;

// Each category is a collection flagged as a tag page (e.g. the "beer" tag has a
// "beer-photography" collection). We render those collections' curated titles and
// descriptions, and pull a representative preview photo from the collection's tag,
// since the category collections themselves don't store photos.
const fetchCategoriesData = async (): Promise<Category[]> => {
    const query = `query {
        collectionCollection(limit: 50, order: [title_ASC], where: {isTagPage: true}) {
            items {
                description
                slug
                title
                tagsCollection(limit: 1) {
                    items {
                        slug
                        linkedFrom {
                            photoCollection(limit: 50) {
                                items {
                                    base64
                                    isFeatured
                                    sys {
                                        publishedAt
                                    }
                                    thumbnail: photo {
                                        height
                                        width
                                        url(transform: {format: WEBP, width: 800})
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }`;
    const response: any = await fetchContent(query);
    const items = response.data?.collectionCollection?.items ?? [];

    return items.reduce((acc: Category[], collection: any) => {
        const tag = collection.tagsCollection?.items?.[0];

        // Only keep the canonical category collection for each tag (e.g. the "beer"
        // tag maps to "beer-photography", not SEO variants like "london-beer-photography").
        if (!tag || collection.slug !== `${tag.slug}-photography`) return acc;

        // prefer the most recently updated featured photo as the preview, falling
        // back to the first available photo
        const photos = tag.linkedFrom?.photoCollection?.items ?? [];
        const previewPhoto =
            [...photos]
                .filter((photo: any) => photo?.isFeatured)
                .sort(
                    (a: any, b: any) =>
                        new Date(b?.sys?.publishedAt ?? 0).getTime() -
                        new Date(a?.sys?.publishedAt ?? 0).getTime()
                )[0] ?? photos[0];

        acc.push({
            description: collection.description,
            previewPhoto,
            slug: collection.slug,
            title: collection.title
        });

        return acc;
    }, []);
};

export const fetchCategories = async () => {
    'use cache';
    cacheTag('contentful', 'collections', 'tags');
    cacheLife('days');

    return fetchCategoriesData();
};

export const fetchAllPhotosForTag = async (tag: string) => {
    'use cache';
    cacheTag('contentful', `tag:${tag}`);
    cacheLife('days');

    const query = `query {
        tagCollection(where: {slug: "${tag}"}, limit: 1) {
            items {
                description
                name
                slug
            }
        }
        collectionCollection(where: {tags: {slug_contains: "${tag}"}, isTagPage_not: true}) {
            items {
                pageTitle
                slug
                title
            }
        }
        photoCollection(where: {tags: {slug_contains: "${tag}"}}, limit: 100, order: [rank_ASC, date_DESC]) {
            items {
                title
                slug
                url
                alt
                base64
                thumbnail: photo {
                    height  
                    url(transform: {format: WEBP, width: 1600})
                    width
                }
                linkedFrom {
                    collectionCollection {
                        items {
                            slug
                        }
                    }
                }
                sys {
                    id
                }
            }
        }
        contentSectionCollection(where: {id_contains: "services-introduction"}) {
            items {
                content
                ctaLabel
                ctaUrl
                secondaryCtaLabel
                secondaryCtaUrl
                theme
                title
            }
        }
    }`;
    const response: any = await fetchContent(query);
    const tagData = response.data?.tagCollection?.items?.[0];

    if (!tagData) {
        return {
            collections: [],
            contentSection: null,
            photos: [],
            tag: null
        };
    }

    const photosWithCollection = response.data.photoCollection.items.map((photo: any) => ({
        ...photo,
        collection: photo.linkedFrom?.collectionCollection?.items?.[0]?.slug
    }));

    return {
        collections: response.data.collectionCollection.items,
        contentSection: response.data.contentSectionCollection.items?.[0],
        photos: photosWithCollection,
        tag: tagData
    };
};

export const fetchExhibition = async (slug: string, preview: boolean = false) => {
    if (preview) return fetchExhibitionData(slug, true);
    return fetchExhibitionCached(slug);
};

const fetchExhibitionCached = async (slug: string) => {
    'use cache';
    cacheTag('contentful', `exhibition:${slug}`);
    cacheLife('days');

    return fetchExhibitionData(slug, false);
};

const fetchExhibitionData = async (slug: string, preview: boolean = false) => {
    const query = `query {
        exhibitionCollection(
            limit: 1,
            preview: ${preview ? 'true' : 'false'},
            where: {OR: [{slug: "${slug}"}, {sys: {id: "${slug}"}}]}
        ) {
            items {
                address
                addressDirectionsUrl
                collaborator
                description
                detailsUrl
                detailsUrlLabel
                endDate
                pageTitle
                slug
                startDate
                title
                openGraphImage {
                    url(transform: {width: 1000})
                }
                photosCollection {
                    items {
                        date
                        description
                        location
                        slug
                        title
                        isFeatured
                        buyUrl
                        photo {
                            hero: photo {
                                height
                                width
                                url(transform: {format: WEBP, width: 2000})
                            }
                            fullSize: photo {
                                description
                                height
                                width
                                url(transform: {format: WEBP, width: 1800})
                            }
                            thumbnail: photo {
                                description
                                height
                                width
                                url(transform: {format: WEBP, width: 1600})
                            }
                            alt
                            base64
                            sys {
                                id
                            }
                        }
                    }
                }
            }
        }
    }`;
    const response: any = await fetchContent(query, preview);

    return response?.data?.exhibitionCollection?.items?.[0] || null;
};

export const fetchAllExhibitions = async () => {
    'use cache';
    cacheTag('contentful', 'exhibitions');
    cacheLife('days');

    const query = `query {
        exhibitionCollection(limit: 100) {
            items {
                slug
                photosCollection {
                    items {
                        slug
                    }
                }
            }
        }
    }`;
    const response: any = await fetchContent(query);

    return (response?.data?.exhibitionCollection?.items ?? []) as {
        slug: string;
        photosCollection: {items: {slug: string}[]};
    }[];
};
