import data from './placeholder-images.json';

export type ImagePlaceholder = {
  src: string;
  hint: string;
  description?: string;
};

export type PlaceholderImages = {
  [key: string]: ImagePlaceholder;
}

export const PlaceHolderImages: PlaceholderImages = data;
