import { Helmet } from "react-helmet-async";
import { useMemo } from "react";

interface SeoProps {
  title: string;
  description: string;
  canonicalPath?: string;
  imageUrl?: string;
  structuredData?: Record<string, any>;
}

export const Seo = ({ title, description, canonicalPath, imageUrl, structuredData }: SeoProps) => {
  const canonicalUrl = useMemo(() => {
    if (typeof window === "undefined") return canonicalPath || "/";
    const origin = window.location.origin;
    if (canonicalPath) return `${origin}${canonicalPath}`;
    return window.location.href;
  }, [canonicalPath]);

  const siteName = "Give & Request Go";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {imageUrl && <meta name="twitter:image" content={imageUrl} />}

      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
    </Helmet>
  );
};
