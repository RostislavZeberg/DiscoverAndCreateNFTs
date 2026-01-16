// DiscoverAndCreateNFTs\src\hooks\useNFTData.ts
import { useState, useEffect } from 'react';
import type { SlideItem, NFTItem } from '../types';

// Импортируем изображения
import img1 from '../assets/slider-1.jpg';
import img2 from '../assets/slider-2.jpg';
import img3 from '../assets/slider-3.jpg';
import img4 from '../assets/slider-4.jpg';
import img5 from '../assets/slider-5.jpg';

// Список изображений для случайного выбора
const imageList = [img1, img2, img3, img4, img5];

const generateRandomTime = () => {
  const hours = Math.floor(Math.random() * 24).toString().padStart(2, '0');
  const minutes = Math.floor(Math.random() * 60).toString().padStart(2, '0');
  const seconds = Math.floor(Math.random() * 60).toString().padStart(2, '0');
  return `${hours}h ${minutes}m ${seconds}s`;
};

const getRandomImage = () => {
  const randomIndex = Math.floor(Math.random() * imageList.length);
  return imageList[randomIndex];
};

export const useNFTData = () => {
  const [slides, setSlides] = useState<SlideItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNFTs = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://api.coingecko.com/api/v3/nfts/list');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Invalid data format from API');
        }

        const slidesData = data.map((item: NFTItem, index: number) => ({
          id: item.id || `nft-${index}`,
          name: item.name || `NFT #${index + 1}`,
          timeLeft: generateRandomTime(),
          image: getRandomImage(),
        }));

        setSlides(slidesData);
        setError(null);
      } catch (err: any) {
        const errorMessage = `Failed to load NFTs: ${err.message}`;
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchNFTs();
  }, []);

  const retryFetch = () => {
    window.location.reload();
  };

  return {
    slides,
    loading,
    error,
    retryFetch,
  };
};