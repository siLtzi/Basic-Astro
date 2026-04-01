export default {
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'isHomepage',
      title: 'Is Homepage',
      type: 'boolean',
      initialValue: false,
      description: 'Set this page as the homepage',
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'metaTitle', title: 'Meta Title', type: 'string' },
        { name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 3 },
        { name: 'ogImage', title: 'OG Image', type: 'image' },
        { name: 'noIndex', title: 'No Index', type: 'boolean', initialValue: false },
      ],
    },
    {
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      of: [
        { type: 'heroSection' },
        { type: 'textSection' },
        { type: 'featuresSection' },
        { type: 'ctaSection' },
        { type: 'contactSection' },
        { type: 'faqSection' },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      isHomepage: 'isHomepage',
    },
    prepare({ title, isHomepage }: { title: string; isHomepage: boolean }) {
      return {
        title: isHomepage ? `🏠 ${title}` : title,
      }
    },
  },
}
