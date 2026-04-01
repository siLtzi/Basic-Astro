import { client } from './sanity'
import type { SiteSettings, Navigation, Page, PageSummary } from '../types/sanity'

async function safeFetch<T>(query: string, params?: Record<string, unknown>): Promise<T | null> {
  try {
    return await client.fetch(query, params)
  } catch {
    return null
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return safeFetch(`*[_type == "siteSettings"][0]{
    siteName,
    siteDescription,
    logo{
      asset->{_id, url},
      alt
    },
    favicon{
      asset->{_id, url}
    },
    ogImage{
      asset->{_id, url}
    },
    socialLinks[]{
      platform,
      url
    },
    contactInfo{
      email,
      phone,
      address,
      companyName,
      vatNumber,
      chamberOfCommerce
    },
    footerText,
    cookieNotice{
      enabled,
      text,
      linkText
    }
  }`)
}

export async function getNavigation(identifier: 'header' | 'footer'): Promise<Navigation | null> {
  return safeFetch(`*[_type == "navigation" && identifier == $identifier][0]{
    title,
    identifier,
    items[]{
      label,
      linkType,
      internalLink->{
        slug,
        isHomepage
      },
      externalUrl,
      openInNewTab
    }
  }`, { identifier })
}

export async function getHomepage(): Promise<Page | null> {
  return safeFetch(`*[_type == "page" && isHomepage == true][0]{
    _id,
    title,
    slug,
    isHomepage,
    seo{
      metaTitle,
      metaDescription,
      ogImage{
        asset->{_id, url}
      },
      noIndex
    },
    sections[]{
      _type,
      _key,
      heading,
      subheading,
      content,
      backgroundImage{
        asset->{_id, url},
        hotspot
      },
      backgroundOverlay,
      primaryCta{
        text,
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      secondaryCta{
        text,
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      alignment,
      backgroundColor,
      maxWidth,
      text,
      features[]{
        title,
        description,
        icon,
        image{
          asset->{_id, url},
          hotspot
        },
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      columns,
      primaryButton{
        text,
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      secondaryButton{
        text,
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      showContactInfo,
      showContactForm,
      formFields[]{
        fieldName,
        fieldType,
        required,
        placeholder
      },
      formAction,
      submitButtonText,
      successMessage,
      faqs[]{
        question,
        answer
      }
    }
  }`)
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  return safeFetch(`*[_type == "page" && slug.current == $slug][0]{
    _id,
    title,
    slug,
    isHomepage,
    seo{
      metaTitle,
      metaDescription,
      ogImage{
        asset->{_id, url}
      },
      noIndex
    },
    sections[]{
      _type,
      _key,
      heading,
      subheading,
      content,
      backgroundImage{
        asset->{_id, url},
        hotspot
      },
      backgroundOverlay,
      primaryCta{
        text,
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      secondaryCta{
        text,
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      alignment,
      backgroundColor,
      maxWidth,
      text,
      features[]{
        title,
        description,
        icon,
        image{
          asset->{_id, url},
          hotspot
        },
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      columns,
      primaryButton{
        text,
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      secondaryButton{
        text,
        link{
          linkType,
          internalLink->{slug, isHomepage},
          externalUrl,
          openInNewTab
        }
      },
      showContactInfo,
      showContactForm,
      formFields[]{
        fieldName,
        fieldType,
        required,
        placeholder
      },
      formAction,
      submitButtonText,
      successMessage,
      faqs[]{
        question,
        answer
      }
    }
  }`, { slug })
}

export async function getAllPages(): Promise<PageSummary[]> {
  return (await safeFetch<PageSummary[]>(`*[_type == "page"]{
    _id,
    _updatedAt,
    title,
    slug,
    isHomepage,
    seo{
      noIndex
    }
  }`)) ?? []
}

export async function getAllPageSlugs(): Promise<{ slug: string }[]> {
  return (await safeFetch<{ slug: string }[]>(`*[_type == "page" && defined(slug.current) && isHomepage != true]{
    "slug": slug.current
  }`)) ?? []
}
