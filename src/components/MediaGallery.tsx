import type { MediaItem } from '@/data/content';

/**
 * Renders screenshots and clips for a project or an achievement.
 *
 * Returns null when there is nothing to show, so callers can drop it in
 * unconditionally and the surrounding layout stays clean while media is still
 * being gathered.
 */
export default function MediaGallery({
  items,
  className = '',
  tone = 'dark',
}: {
  items?: MediaItem[];
  className?: string;
  /** Surface the gallery sits on, so captions stay legible on both. */
  tone?: 'dark' | 'light';
}) {
  if (!items || items.length === 0) return null;

  const captionClass = tone === 'dark' ? 'text-canvas/85' : 'text-primary';

  return (
    <ul
      className={`grid gap-4 ${items.length > 1 ? 'sm:grid-cols-2' : ''} ${className}`}
    >
      {items.map((item) => (
        <li
          key={item.src}
          className={`flex flex-col ${item.type === 'embed' ? 'sm:col-span-2' : ''}`}
        >
          <figure className="m-0 flex flex-1 flex-col">
            <div
              className={`overflow-hidden border border-secondary bg-ink ${
                item.type === 'embed' ? 'aspect-video' : ''
              }`}
            >
              {item.type === 'embed' ? (
                <iframe
                  src={item.src}
                  title={item.alt}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="block h-full w-full border-0"
                />
              ) : item.type === 'video' ? (
                <video
                  src={item.src}
                  poster={item.poster}
                  controls
                  playsInline
                  // Never autoplay: it hijacks the page and burns mobile data.
                  preload="metadata"
                  aria-label={item.alt}
                  className="block h-auto w-full"
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              )}
            </div>
            {(item.caption || item.href) && (
              <figcaption className={`mt-2 font-body text-xs ${captionClass}`}>
                {item.caption}
                {item.href && (
                  <>
                    {item.caption && ' '}
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline underline-offset-2 hover:text-secondary"
                    >
                      Watch on YouTube
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </>
                )}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  );
}
