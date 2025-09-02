"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const galleryImages = [
  { id: 1, src: 'https://picsum.photos/id/1015/800/1000', alt: 'Close-up of product texture', hint: 'serum texture', aspect: 'portrait' },
  { id: 2, src: 'https://picsum.photos/id/102/800/600', alt: 'Model with glowing skin', hint: 'glowing skin', aspect: 'landscape' },
  { id: 3, src: 'https://picsum.photos/id/1025/800/800', alt: 'Product lifestyle shot', hint: 'product lifestyle', aspect: 'square' },
  { id: 4, src: 'https://picsum.photos/id/103/800/1200', alt: 'Water droplets on skin', hint: 'water skin', aspect: 'portrait' },
  { id: 5, src: 'https://picsum.photos/id/106/800/800', alt: 'Minimalist product arrangement', hint: 'product arrangement', aspect: 'square' },
  { id: 6, src: 'https://picsum.photos/id/111/1000/800', alt: 'Natural light on face', hint: 'natural light', aspect: 'landscape' },
  { id: 7, src: 'https://picsum.photos/id/119/800/1000', alt: 'Skincare routine moment', hint: 'skincare routine', aspect: 'portrait' },
  { id: 8, src: 'https://picsum.photos/id/124/1200/800', alt: 'Bottle with soft shadows', hint: 'bottle shadows', aspect: 'landscape' },
  { id: 9, src: 'https://picsum.photos/id/137/800/1000', alt: 'Pearl-like serum drop', hint: 'serum drop', aspect: 'portrait' },
];

export default function GalleryPage() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <>
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
                <div className="text-center">
                    <h1 className="mt-1 text-4xl font-headline font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
                        The World of Luminae
                    </h1>
                    <p className="max-w-xl mt-5 mx-auto text-xl text-muted-foreground">
                        Inspiration from our campaigns and our community. Share your moments with #LuminaeGlow.
                    </p>
                </div>

                <div className="mt-16 columns-2 md:columns-3 gap-4">
                    {galleryImages.map((image, idx) => (
                        <div key={image.id} className="mb-4 break-inside-avoid" onClick={() => setSelectedImage(image.src)}>
                            <Image
                                src={image.src}
                                alt={image.alt}
                                width={800}
                                height={image.aspect === 'portrait' ? 1000 : image.aspect === 'landscape' ? 600 : 800}
                                className="w-full h-auto rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                                data-ai-hint={image.hint}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
                <DialogContent className="max-w-4xl p-0 border-0">
                    {selectedImage && (
                        <Image
                            src={selectedImage}
                            alt="Enlarged gallery view"
                            width={1200}
                            height={800}
                            className="w-full h-auto rounded-lg"
                        />
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
