import React, { useState, useEffect } from 'react';
import { QuickLink } from '../types';

const QuickLinkCard: React.FC<{ link: QuickLink; onClick: () => void; }> = ({ link, onClick }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (link.imageUrls.length <= 1) return;

        const intervalId = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % link.imageUrls.length);
        }, 3000);

        return () => clearInterval(intervalId);
    }, [link.imageUrls.length]);

    return (
        <button 
            onClick={onClick} 
            className="bg-arkaenia-surface rounded-lg group text-left overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
            <div className="relative w-full aspect-square">
                {link.imageUrls.map((url, index) => (
                    <div
                        key={index}
                        className={`w-full h-full absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                            currentIndex === index ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{ backgroundImage: `url(${url})` }}
                    />
                ))}
            </div>
            <div className="p-4">
                 <h3 className="font-bold text-base text-arkaenia-accent capitalize truncate">{link.title}</h3>
            </div>
        </button>
    );
};

export default QuickLinkCard;
