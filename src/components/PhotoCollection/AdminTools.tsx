'use client';

import {useEffect, useMemo, useState} from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Button from '@/components/Button';

type SortOption = 'index' | 'title';
type PhotoFilter = 'all' | 'used' | 'unused';
type LayoutKey = number | string;

interface LayoutBlockLike {
    items?: {photos?: LayoutKey[]}[];
    photos?: LayoutKey[];
    theme?: string;
}

interface Props {
    // collection layouts reference photos by index, tag layouts by slug
    keyBy?: 'index' | 'slug';
    layout?: LayoutBlockLike[];
    photos: Photo[];
}

const PhotosCollectionAdminTools: React.FC<Props> = ({keyBy = 'index', layout, photos}) => {
    const [isActive, setIsActive] = useState(false);
    const [sortBy, setSortBy] = useState<SortOption>('index');
    const [filterText, setFilterText] = useState('');
    const [photoFilter, setPhotoFilter] = useState<PhotoFilter>('all');
    const [copied, setCopied] = useState<LayoutKey | null>(null);

    const usedKeys = useMemo(() => {
        return new Set<LayoutKey>(
            layout?.flatMap(item => {
                return item.theme && item.items
                    ? item.items.flatMap(themeItem => themeItem.photos || [])
                    : item.photos || [];
            }) || []
        );
    }, [layout]);

    const keyOf = (photo: Photo, index: number): LayoutKey =>
        keyBy === 'slug' ? photo.slug : index;

    const copyKey = (key: LayoutKey) => {
        navigator.clipboard?.writeText(String(key));
        setCopied(key);
    };

    // sort and filter photos based on current options
    const sortedPhotos = useMemo(() => {
        let filtered = photos;

        // filter by title or slug if filter text is provided
        const query = filterText.trim().toLowerCase();
        if (query) {
            filtered = photos.filter(
                photo =>
                    photo.title.toLowerCase().includes(query) ||
                    photo.slug?.toLowerCase().includes(query)
            );
        }

        // filter by photo usage
        if (photoFilter !== 'all') {
            filtered = filtered.filter(photo => {
                const isUsed = usedKeys.has(keyBy === 'slug' ? photo.slug : photos.indexOf(photo));
                return photoFilter === 'used' ? isUsed : !isUsed;
            });
        }

        // sort based on current sort option
        if (sortBy === 'title') {
            return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
        }
        return filtered; // default to index order
    }, [photos, sortBy, filterText, photoFilter, usedKeys, keyBy]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 't' || event.metaKey || event.ctrlKey || event.altKey) return;

            const target = event.target;
            if (
                target instanceof HTMLElement &&
                (target.isContentEditable ||
                    target.closest('input, textarea, select, [contenteditable="true"]'))
            ) {
                return;
            }

            event.preventDefault();
            setIsActive(prev => !prev);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="fixed bottom-0 z-50 flex max-h-[35vh] w-full flex-col gap-4 overflow-y-auto border-4 border-black/40 bg-black/90 px-4 text-white shadow-xl">
            <div className="sticky top-0 z-20 flex items-center justify-between bg-black/90 py-2">
                <Button onClick={() => setIsActive(!isActive)}>
                    {isActive ? 'Hide' : 'Show'} tools
                </Button>
                {isActive && (
                    <div className="flex items-center gap-4 space-x-4 divide-x divide-white/40">
                        <div className="flex items-center gap-2">
                            <span className="text-sm">Search:</span>
                            <input
                                className="rounded border border-white/20 bg-black/40 px-2 py-1 text-sm text-white placeholder-white/60 focus:border-white focus:outline-none"
                                onChange={e => setFilterText(e.target.value)}
                                placeholder="Search titles or slugs..."
                                type="search"
                                value={filterText}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm">Filter:</span>
                            <div className="flex gap-2">
                                <Button
                                    onClick={() => setPhotoFilter('all')}
                                    theme={photoFilter === 'all' ? 'primary' : 'secondary'}
                                >
                                    All
                                </Button>
                                <Button
                                    onClick={() => setPhotoFilter('used')}
                                    theme={photoFilter === 'used' ? 'primary' : 'secondary'}
                                >
                                    Used
                                </Button>
                                <Button
                                    onClick={() => setPhotoFilter('unused')}
                                    theme={photoFilter === 'unused' ? 'primary' : 'secondary'}
                                >
                                    Unused
                                </Button>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm">Sort by:</span>
                            <div className="flex gap-2">
                                <Button
                                    onClick={() => setSortBy('index')}
                                    theme={sortBy === 'index' ? 'primary' : 'secondary'}
                                >
                                    Index
                                </Button>
                                <Button
                                    onClick={() => setSortBy('title')}
                                    theme={sortBy === 'title' ? 'primary' : 'secondary'}
                                >
                                    Title
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {isActive && (
                <div className="grid w-full grid-cols-12 gap-4 py-4">
                    {sortedPhotos.map(photo => {
                        const originalIndex = photos.indexOf(photo);
                        const key = keyOf(photo, originalIndex);

                        return (
                            <button
                                key={`${photo.sys?.id} - ${originalIndex}`}
                                className="relative col-span-1 cursor-copy text-left"
                                onClick={() => copyKey(key)}
                                title={`Copy ${key}`}
                                type="button"
                            >
                                <Image
                                    alt={photo.title}
                                    className={clsx({
                                        'opacity-30': usedKeys.has(key)
                                    })}
                                    height={200}
                                    width={200}
                                    src={photo.thumbnail.url}
                                />
                                <div className="absolute top-2 left-2 bg-black/60 p-1">
                                    {copied === key ? 'Copied' : originalIndex}
                                </div>
                                <div className="absolute right-2 bottom-2 left-2 bg-black/60 p-1 text-xs break-all">
                                    {keyBy === 'slug' ? photo.slug : photo.title}
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default PhotosCollectionAdminTools;
