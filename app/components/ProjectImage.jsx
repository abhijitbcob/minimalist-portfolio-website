export function ProjectImage({ category, name, image, alt, className, priority = false }) {
  const path = (size) => `/images/${category}/${size}/image-${image}.jpg`;
  const double = (size) => `/images/${category}/${size}/image-${image}@2x.jpg`;
  return <picture className={className}>
    <source media="(min-width: 75rem)" srcSet={`${path('desktop')} 1x, ${double('desktop')} 2x`} />
    <source media="(min-width: 48rem)" srcSet={`${path('tablet')} 1x, ${double('tablet')} 2x`} />
    <img src={path('mobile')} srcSet={`${path('mobile')} 1x, ${double('mobile')} 2x`} alt={alt || `${name} website preview`} fetchPriority={priority ? 'high' : undefined} />
  </picture>;
}
