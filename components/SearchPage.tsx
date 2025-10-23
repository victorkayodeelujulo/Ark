import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { GENRES } from '../constants';
import ProductCard from './ProductCard';
import { SearchIcon } from './IconComponents';

interface SearchPageProps {
  products: Product[];
  wishlist: string[];
  onProductSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (productId: string) => void;
  onRemoveFromWishlist: (productId: string) => void;
}

const GenreCard: React.FC<{ genre: typeof GENRES[0] }> = ({ genre }) => (
    <div 
        className="relative rounded-lg overflow-hidden cursor-pointer group aspect-square"
        style={{ backgroundColor: genre.color }}
    >
        <h3 className="text-white text-xl font-bold p-4 absolute top-0 left-0">{genre.name}</h3>
        <img 
            src={genre.imageUrl} 
            alt={genre.name} 
            className="absolute -bottom-4 -right-4 w-24 h-24 rotate-[25deg] transform transition-transform duration-300 group-hover:scale-110" 
        />
    </div>
);

const SearchPage: React.FC<SearchPageProps> = ({ products, wishlist, onProductSelect, onAddToCart, onAddToWishlist, onRemoveFromWishlist }) => {
    const [query, setQuery] = useState('');

    const filteredProducts = useMemo(() => {
        if (!query.trim()) {
            return [];
        }
        const lowercasedQuery = query.toLowerCase();
        return products.filter(product => 
            product.name.toLowerCase().includes(lowercasedQuery) ||
            product.brand.toLowerCase().includes(lowercasedQuery)
        );
    }, [query, products]);

    return (
        <div className="animate-fadeIn">
            <div className="relative mb-8">
                <SearchIcon className="absolute w-6 h-6 text-arkaenia-subtext top-1/2 left-4 -translate-y-1/2" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for items or brands..."
                    className="w-full py-3 pl-14 pr-4 text-arkaenia-text text-lg rounded-lg bg-arkaenia-surface border border-transparent focus:bg-arkaenia-card focus:border-arkaenia-accent outline-none transition-colors"
                />
            </div>

            {query.trim() ? (
                <div>
                    <h2 className="text-2xl font-bold text-arkaenia-accent mb-6">
                        {filteredProducts.length > 0 ? `Results for "${query}"` : `No results for "${query}"`}
                    </h2>
                    {filteredProducts.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    wishlist={wishlist}
                                    onProductSelect={onProductSelect}
                                    onAddToCart={onAddToCart}
                                    onAddToWishlist={onAddToWishlist}
                                    onRemoveFromWishlist={onRemoveFromWishlist}
                                />
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div>
                    <h1 className="text-3xl font-bold text-arkaenia-accent mb-6">Browse All</h1>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {GENRES.map(genre => (
                            <GenreCard key={genre.id} genre={genre} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchPage;