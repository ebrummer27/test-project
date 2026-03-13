import { defineType, defineField } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "order",      title: "Sort Order",   type: "number" }),
    defineField({ name: "quote",      title: "Quote",        type: "text",   validation: (R) => R.required() }),
    defineField({ name: "authorName", title: "Author Name",  type: "string", validation: (R) => R.required() }),
    defineField({ name: "authorRole", title: "Author Role",  type: "string" }),
    defineField({ name: "company",    title: "Company",      type: "string" }),
  ],
  preview: {
    select: { title: "authorName", subtitle: "company" },
  },
});
