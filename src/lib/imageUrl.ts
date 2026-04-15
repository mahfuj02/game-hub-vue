const fallbackImage =
  'https://via.placeholder.com/600x400?text=No+Image';

export function getCroppedImageUrl(url?: string) {
  if (!url) return fallbackImage;

  const target = 'media/';
  const index = url.indexOf(target);
  if (index === -1) return url;

  const splitIndex = index + target.length;
  return `${url.slice(0, splitIndex)}crop/600/400/${url.slice(splitIndex)}`;
}
