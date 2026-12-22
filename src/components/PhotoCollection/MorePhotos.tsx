'use client';

import {useState} from 'react';
import Button from '@/components/Button';
import PhotoMasonry from './Masonry';

interface Props {
    photos: Photo[];
}

const MorePhotos: React.FC<Props> = ({photos}) => {
    const [isOpen, setIsOpen] = useState(false);

    if (!isOpen) {
        return (
            <div className="mt-4 px-4 md:mx-auto md:mt-8 md:max-w-360 md:px-8 lg:mt-12">
                <Button
                    className="self-center"
                    onClick={() => setIsOpen(true)}
                    theme="secondary"
                    type="button"
                >
                    View more related photos
                </Button>
            </div>
        );
    }

    return (
        <div className="mt-4 md:mt-8 lg:mt-12">
            <PhotoMasonry items={photos} />
        </div>
    );
};

export default MorePhotos;
