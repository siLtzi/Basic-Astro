const linkObject = {
  name: 'link',
  title: 'Link',
  type: 'object',
  fields: [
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
  ],
}

export const heroSection = {
  name: 'heroSection',
  title: 'Hero Section',
  type: 'object',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'subheading', title: 'Subheading', type: 'text', rows: 2 },
    { name: 'backgroundImage', title: 'Background Image', type: 'image', options: { hotspot: true } },
    { name: 'backgroundOverlay', title: 'Background Overlay', type: 'boolean', initialValue: false },
    {
      name: 'primaryCta',
      title: 'Primary CTA',
      type: 'object',
      fields: [
        { name: 'text', title: 'Button Text', type: 'string' },
        linkObject,
      ],
    },
    {
      name: 'secondaryCta',
      title: 'Secondary CTA',
      type: 'object',
      fields: [
        { name: 'text', title: 'Button Text', type: 'string' },
        linkObject,
      ],
    },
    {
      name: 'alignment',
      title: 'Text Alignment',
      type: 'string',
      options: { list: ['left', 'center', 'right'] },
      initialValue: 'center',
    },
  ],
  preview: {
    select: { title: 'heading' },
    prepare({ title }: { title: string }) {
      return { title: title || 'Hero Section', subtitle: 'Hero' }
    },
  },
}

export const textSection = {
  name: 'textSection',
  title: 'Text Section',
  type: 'object',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string' },
    { name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }, { type: 'image' }] },
    {
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: { list: ['white', 'gray', 'primary'] },
      initialValue: 'white',
    },
    {
      name: 'maxWidth',
      title: 'Max Width',
      type: 'string',
      options: { list: ['narrow', 'medium', 'wide'] },
      initialValue: 'medium',
    },
  ],
  preview: {
    select: { title: 'heading' },
    prepare({ title }: { title: string }) {
      return { title: title || 'Text Section', subtitle: 'Text' }
    },
  },
}

export const featuresSection = {
  name: 'featuresSection',
  title: 'Features Section',
  type: 'object',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string' },
    { name: 'subheading', title: 'Subheading', type: 'text', rows: 2 },
    {
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Title', type: 'string', validation: (Rule: any) => Rule.required() },
            { name: 'description', title: 'Description', type: 'text', rows: 3 },
            { name: 'icon', title: 'Icon Name', type: 'string', description: 'Lucide icon name (e.g. "heart", "star")' },
            { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
            linkObject,
          ],
          preview: {
            select: { title: 'title' },
          },
        },
      ],
    },
    {
      name: 'columns',
      title: 'Columns',
      type: 'number',
      options: { list: [2, 3, 4] },
      initialValue: 3,
    },
    {
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: { list: ['white', 'gray', 'primary'] },
      initialValue: 'white',
    },
  ],
  preview: {
    select: { title: 'heading' },
    prepare({ title }: { title: string }) {
      return { title: title || 'Features Section', subtitle: 'Features' }
    },
  },
}

export const ctaSection = {
  name: 'ctaSection',
  title: 'CTA Section',
  type: 'object',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'text', title: 'Text', type: 'text', rows: 2 },
    {
      name: 'primaryButton',
      title: 'Primary Button',
      type: 'object',
      fields: [
        { name: 'text', title: 'Button Text', type: 'string' },
        linkObject,
      ],
    },
    {
      name: 'secondaryButton',
      title: 'Secondary Button',
      type: 'object',
      fields: [
        { name: 'text', title: 'Button Text', type: 'string' },
        linkObject,
      ],
    },
    { name: 'backgroundImage', title: 'Background Image', type: 'image', options: { hotspot: true } },
    {
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: { list: ['primary', 'dark', 'light'] },
      initialValue: 'primary',
    },
  ],
  preview: {
    select: { title: 'heading' },
    prepare({ title }: { title: string }) {
      return { title: title || 'CTA Section', subtitle: 'CTA' }
    },
  },
}

export const contactSection = {
  name: 'contactSection',
  title: 'Contact Section',
  type: 'object',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string' },
    { name: 'text', title: 'Text', type: 'text', rows: 2 },
    { name: 'showContactInfo', title: 'Show Contact Info', type: 'boolean', initialValue: true },
    { name: 'showContactForm', title: 'Show Contact Form', type: 'boolean', initialValue: true },
    {
      name: 'formFields',
      title: 'Custom Form Fields',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'fieldName', title: 'Field Name', type: 'string', validation: (Rule: any) => Rule.required() },
            {
              name: 'fieldType',
              title: 'Field Type',
              type: 'string',
              options: { list: ['text', 'email', 'tel', 'textarea'] },
              initialValue: 'text',
            },
            { name: 'required', title: 'Required', type: 'boolean', initialValue: false },
            { name: 'placeholder', title: 'Placeholder', type: 'string' },
          ],
          preview: {
            select: { title: 'fieldName', subtitle: 'fieldType' },
          },
        },
      ],
    },
    { name: 'formAction', title: 'Form Action URL', type: 'url', description: 'URL to submit the form to (e.g., Formspree, Netlify Forms)' },
    { name: 'submitButtonText', title: 'Submit Button Text', type: 'string', initialValue: 'Send Message' },
    { name: 'successMessage', title: 'Success Message', type: 'string', initialValue: 'Thank you for your message!' },
    {
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: { list: ['white', 'gray', 'primary'] },
      initialValue: 'gray',
    },
  ],
  preview: {
    select: { title: 'heading' },
    prepare({ title }: { title: string }) {
      return { title: title || 'Contact Section', subtitle: 'Contact' }
    },
  },
}

export const faqSection = {
  name: 'faqSection',
  title: 'FAQ Section',
  type: 'object',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string' },
    { name: 'subheading', title: 'Subheading', type: 'text', rows: 2 },
    {
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'question', title: 'Question', type: 'string', validation: (Rule: any) => Rule.required() },
            { name: 'answer', title: 'Answer', type: 'array', of: [{ type: 'block' }] },
          ],
          preview: {
            select: { title: 'question' },
          },
        },
      ],
    },
    {
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: { list: ['white', 'gray'] },
      initialValue: 'white',
    },
  ],
  preview: {
    select: { title: 'heading' },
    prepare({ title }: { title: string }) {
      return { title: title || 'FAQ Section', subtitle: 'FAQ' }
    },
  },
}
