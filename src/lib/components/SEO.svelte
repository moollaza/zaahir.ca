<script lang="ts">
  interface Props {
    title: string;
    description: string;
    url: string;
    image?: string;
    imageAlt?: string;
    type?: string;
    noindex?: boolean;
    jsonLd?: Record<string, unknown>;
  }

  let { title, description, url, image, imageAlt, type = "website", noindex = false, jsonLd }: Props = $props();

  const siteName = "Zaahir Moolla";

  // Generate dynamic OG image URL if no custom image provided
  const ogImage = $derived(
    image ||
      `https://zaahir.ca/og?${new URLSearchParams({
        title,
        description,
      }).toString()}`,
  );
  const ogImageAlt = $derived(imageAlt ?? title);

  // Escape "<" so the JSON can't close the script tag early
  const jsonLdScript = $derived(
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</` + "script>" : "",
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if noindex}
    <meta name="robots" content="noindex" />
  {:else}
    <link rel="canonical" href={url} />
  {/if}

  <!-- Open Graph -->
  <meta property="og:type" content={type} />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={ogImageAlt} />
  <meta property="og:site_name" content={siteName} />
  <meta property="og:locale" content="en_CA" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content={url} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />
  <meta name="twitter:image:alt" content={ogImageAlt} />

  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static, escaped JSON-LD -->
  {@html jsonLdScript}
</svelte:head>
