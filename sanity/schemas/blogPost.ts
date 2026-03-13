import { defineType, defineField } from "sanity";

export const blogPost = defineType({
  name: "blogPost",
  title: "Blog Post (ENCsider)",
  type: "document",
  fields: [
    defineField({ name: "title",       title: "Title",        type: "string",   validation: (R) => R.required() }),
    defineField({ name: "slug",        title: "Slug",         type: "slug",     options: { source: "title" }, validation: (R) => R.required() }),
    defineField({ name: "publishedAt", title: "Published At", type: "datetime", initialValue: () => new Date().toISOString() }),
    defineField({ name: "category",    title: "Category",     type: "string" }),
    defineField({
      name: "image",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [{ type: "block" }, { type: "image" }],
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "publishedAt", media: "image" },
  },
});
