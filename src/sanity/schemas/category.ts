import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'color',
      title: 'Accent Color',
      type: 'string',
      description: 'Used for UI branding of this category',
      options: {
        list: [
          { title: 'Blue', value: '#3b82f6' },
          { title: 'Red', value: '#ef4444' },
          { title: 'Green', value: '#22c55e' },
          { title: 'Purple', value: '#a855f7' },
          { title: 'Orange', value: '#f97316' },
        ]
      }
    }),
  ],
});
