import { useEffect } from 'react';

const DEFAULT_DESCRIPTION =
  'Memoize is an interactive algorithm visualizer for learning sorting algorithms, graph algorithms, data structures, and backtracking step by step.';

const setMeta = (attribute, key, content) => {
  if (!content) return;

  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const setLink = (rel, href) => {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
};

export default function SEO({
  title = 'Interactive Algorithm Visualizer | Memoize',
  description = DEFAULT_DESCRIPTION,
  path = '/',
  type = 'website',
  structuredData,
}) {
  useEffect(() => {
    const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
    const canonicalUrl = new URL(path, siteUrl).href;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large');
    setMeta('name', 'theme-color', '#4f46e5');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:site_name', 'Memoize');
    setMeta('property', 'og:image', new URL('/og-image.svg', siteUrl).href);
    setMeta('property', 'og:image:alt', 'Memoize interactive algorithm visualizer');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', new URL('/og-image.svg', siteUrl).href);
    setLink('canonical', canonicalUrl);

    let script = document.head.querySelector('script[data-seo-jsonld]');
    if (structuredData) {
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.seoJsonld = 'true';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    } else if (script) {
      script.remove();
    }
  }, [description, path, structuredData, title, type]);

  return null;
}

