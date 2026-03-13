import { defineType, defineField } from "sanity";

export const methodStep = defineType({
  name: "methodStep",
  title: "Method Step",
  type: "document",
  fields: [
    defineField({ name: "order",       title: "Sort Order",  type: "number" }),
    defineField({ name: "number",      title: "Step Number (e.g. '01')", type: "string" }),
    defineField({ name: "title",       title: "Title",       type: "string", validation: (R) => R.required() }),
    defineField({ name: "description", title: "Description", type: "text",   validation: (R) => R.required() }),
    defineField({ name: "linkLabel",   title: "Link Label",  type: "string" }),
    defineField({ name: "linkHref",    title: "Link Href",   type: "string" }),
  ],
  preview: {
    select: { title: "title", subtitle: "number" },
  },
});
