const linkFields = [
  {
    name: 'linkType',
    title: 'Link Type',
    type: 'string',
    options: {
      list: [
        { title: 'Internal', value: 'internal' },
        { title: 'External', value: 'external' },
      ],
    },
    initialValue: 'internal',
  },
  {
    name: 'internalLink',
    title: 'Internal Link',
    type: 'reference',
    to: [{ type: 'page' }],
    hidden: ({ parent }: any) => parent?.linkType !== 'internal',
  },
  {
    name: 'externalUrl',
    title: 'External URL',
    type: 'url',
    hidden: ({ parent }: any) => parent?.linkType !== 'external',
  },
  {
    name: 'openInNewTab',
    title: 'Open in New Tab',
    type: 'boolean',
    initialValue: false,
  },
]

export default {
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'identifier',
      title: 'Identifier',
      type: 'string',
      options: {
        list: [
          { title: 'Header', value: 'header' },
          { title: 'Footer', value: 'footer' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'items',
      title: 'Navigation Items',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            ...linkFields,
          ],
          preview: {
            select: { title: 'label' },
          },
        },
      ],
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'identifier' },
  },
}
