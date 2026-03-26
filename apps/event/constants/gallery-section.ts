export type GalleryPosition = {
    /** rendered width in px */
    w: number;
    /** rendered height in px */
    h: number;
    /** marginTop offset in px — creates the staggered up/down effect */
    offsetY: number;
    /** 0–1 opacity */
    opacity: number;
};

/**
 * Visual slot positions keyed by relative index from the active image.
 * Index 0 → far-left (relPos -2)
 * Index 2 → center / active (relPos 0)
 * Index 4 → far-right (relPos +2)
 */
export const GALLERY_POSITIONS: GalleryPosition[] = [
    { w: 200, h: 340, offsetY: 120, opacity: 0.6 }, // slot -2  (far left)
    { w: 220, h: 340, offsetY: 80,  opacity: 0.8 }, // slot -1  (left)
    { w: 340, h: 440, offsetY: 0,   opacity: 1   }, // slot  0  (center / active)
    { w: 190, h: 320, offsetY: 60,  opacity: 0.8 }, // slot +1  (right)
    { w: 240, h: 320, offsetY: 100, opacity: 0.6 }, // slot +2  (far right)
];

export const gallerySection = {
    label: "Our Gallery",
    heading: "Exclusive Event Gallery",
    images: [
        { src: "/images/gallery/gallery-1.jpg", alt: "Event guests celebrating with drinks" },
        { src: "/images/gallery/gallery-2.jpg", alt: "Ambient bar lighting at an event" },
        { src: "/images/gallery/gallery-3.jpg", alt: "Group of friends cheering with beers" },
        { src: "/images/gallery/gallery-4.jpg", alt: "Casino night event setup" },
        { src: "/images/gallery/gallery-5.jpg", alt: "Guests enjoying an evening event" },
    ],
} as const;