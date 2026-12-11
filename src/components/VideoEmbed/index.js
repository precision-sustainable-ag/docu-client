import styles from './styles.module.css';

function getYouTubeVideoId(url) {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, '');

    if (hostname === 'youtu.be') {
      return parsedUrl.pathname.split('/').filter(Boolean)[0] ?? null;
    }

    if (
      hostname === 'youtube.com' ||
      hostname === 'm.youtube.com'
    ) {
      if (parsedUrl.pathname === '/watch') {
        return parsedUrl.searchParams.get('v');
      }

      const pathMatch = parsedUrl.pathname.match(
        /^\/(?:embed|shorts)\/([^/?]+)/,
      );
      return pathMatch?.[1] ?? null;
    }
  } catch {
    return null;
  }

  return null;
}

export default function VideoEmbed({url}) {
  const videoId = getYouTubeVideoId(url);

  if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
    return (
      <p>
        <a href={url} rel="noreferrer" target="_blank">
          Open the linked video
        </a>
      </p>
    );
  }

  return (
    <div className={styles.videoContainer}>
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title="Embedded documentation video"
      />
    </div>
  );
}
