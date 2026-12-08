export function getNewsletterConfig() {
  const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID);
  const templateId = Number(process.env.BREVO_NEWSLETTER_DOI_TEMPLATE_ID);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (
    !Number.isSafeInteger(listId) || listId < 1 ||
    !Number.isSafeInteger(templateId) || templateId < 1 ||
    !siteUrl
  ) {
    return null;
  }

  try {
    const redirectUrl = new URL("/ebook", siteUrl);
    if (!["http:", "https:"].includes(redirectUrl.protocol)) return null;

    return { listId, templateId, redirectUrl: redirectUrl.href };
  } catch {
    return null;
  }
}
