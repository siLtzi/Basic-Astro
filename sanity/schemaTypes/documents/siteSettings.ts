export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text',
      rows: 3,
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        },
      ],
    },
    {
      name: 'ogImage',
      title: 'Default OG Image',
      type: 'image',
      description: 'Default image for social media sharing (1200x630)',
    },
    {
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Facebook', value: 'facebook' },
                  { title: 'Twitter', value: 'twitter' },
                  { title: 'Instagram', value: 'instagram' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'YouTube', value: 'youtube' },
                  { title: 'TikTok', value: 'tiktok' },
                  { title: 'GitHub', value: 'github' },
                ],
              },
            },
            {
              name: 'url',
              title: 'URL',
              type: 'url',
            },
          ],
        },
      ],
    },
    {
      name: 'contactInfo',
      title: 'Contact Information',
      type: 'object',
      fields: [
        { name: 'companyName', title: 'Company Name', type: 'string' },
        { name: 'email', title: 'Email', type: 'string' },
        { name: 'phone', title: 'Phone', type: 'string' },
        { name: 'address', title: 'Address', type: 'text', rows: 3 },
        { name: 'vatNumber', title: 'VAT Number', type: 'string' },
        { name: 'chamberOfCommerce', title: 'Chamber of Commerce', type: 'string' },
      ],
    },
    {
      name: 'footerText',
      title: 'Footer Text',
      type: 'string',
      description: 'Custom footer text (defaults to © Year Company Name)',
    },
    {
      name: 'cookieNotice',
      title: 'Cookie Notice',
      type: 'object',
      fields: [
        { name: 'enabled', title: 'Enable Cookie Notice', type: 'boolean' },
        { name: 'text', title: 'Notice Text', type: 'string' },
        { name: 'linkText', title: 'Link Text', type: 'string' },
      ],
    },
  ],
  preview: {
    select: { title: 'siteName' },
  },
}
