import { defineType, defineField } from "sanity";

export const workProject = defineType({
  name: "workProject",
  title: "Work Project",
  type: "document",
  fields: [
    defineField({ name: "title",    title: "Title",    type: "string", validation: (R) => R.required() }),
    defineField({ name: "slug",     title: "Slug",     type: "slug",   options: { source: "title" }, validation: (R) => R.required() }),
    defineField({ name: "order",    title: "Sort Order", type: "number" }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "tagline",  title: "Tagline",  type: "string" }),
    defineField({ name: "bgColor",  title: "Background Color (hex)", type: "string", initialValue: "#f4f4f2" }),
    defineField({ name: "darkText", title: "Light text (dark background)?", type: "boolean", initialValue: false }),
    defineField({
      name: "services",
      title: "Services",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "image",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image" },
  },
});
