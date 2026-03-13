import { defineType, defineField } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "order", title: "Sort Order", type: "number", validation: (R) => R.required() }),
    defineField({ name: "name",  title: "Service Name", type: "string", validation: (R) => R.required() }),
  ],
  preview: {
    select: { title: "name", subtitle: "order" },
  },
});
