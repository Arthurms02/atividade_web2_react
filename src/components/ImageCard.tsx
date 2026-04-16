import React from 'react';

type Props = {
    Image: {
        id: number;
        src: string;
        alt: string;
        descricao: string;
    };

};


function ImageCard({ Image }: Props) {
    return (
        <div className="border border-gray-300 p-4 m-4 rounded-lg shadow-md">
            <img
                src={Image.src}
                alt={Image.alt}
                className="w-full h-auto rounded-md"
            />
            <p className="mt-2 text-gray-700 text-sm">{Image.descricao}</p>
        </div>
    );
};

export default ImageCard;