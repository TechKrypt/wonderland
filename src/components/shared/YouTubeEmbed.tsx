/**
 * YouTubeEmbed — responsive, lazy-loaded YouTube iframe.
 * Uses placeholder URLs until real video IDs are added.
 */
export function YouTubeEmbed({ url, title }: { url: string; title: string }) {
  return (
    <div className="aspect-video overflow-hidden rounded-xl border border-navy-100 bg-navy">
      <iframe
        src={url}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="size-full"
      />
    </div>
  );
}
