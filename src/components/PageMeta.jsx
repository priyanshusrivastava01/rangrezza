import { useEffect } from 'react';

export default function PageMeta({
  title,
  description,
  canonicalPath,
  noindex = false,
}) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }

    let metaRobots = document.querySelector('meta[name="robots"]');
    if (noindex) {
      if (!metaRobots) {
        metaRobots = document.createElement('meta');
        metaRobots.setAttribute('name', 'robots');
        document.head.appendChild(metaRobots);
      }
      metaRobots.setAttribute('content', 'noindex, nofollow');
    } else if (metaRobots) {
      metaRobots.setAttribute('content', 'index, follow');
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalPath && !noindex && typeof window !== 'undefined') {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
      canonicalLink.setAttribute('href', `${window.location.origin}${normalizedPath}`);
    } else if (canonicalLink && noindex) {
      canonicalLink.remove();
    }
  }, [title, description, canonicalPath, noindex]);

  return null;
}
