import { defineType, defineField } from "sanity";

export const faqItem = defineType({
  name: "faqItem",
  title: "FAQ Item",
  type: "document",
  fields: [
    defineField({ name: "order",    title: "Sort Order", type: "number" }),
    defineField({ name: "question", title: "Question",   type: "string", validation: (R) => R.required() }),
    defineField({ name: "answer",   title: "Answer",     type: "text",   validation: (R) => R.required() }),
  ],
  preview: {
    select: { title: "question" },
  },
});
