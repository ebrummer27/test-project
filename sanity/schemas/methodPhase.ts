import { defineType, defineField } from "sanity";

export const methodPhase = defineType({
  name: "methodPhase",
  title: "Method Phase",
  type: "document",
  fields: [
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "number",
      title: "Phase Number",
      type: "string",
      description: 'Display label, e.g. "01"',
    }),
    defineField({
      name: "title",
      title: "Phase Title",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "Bold standout line beneath the title",
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "deliverables",
      title: "Deliverables",
      type: "array",
      of: [{ type: "string" }],
      description: "What this phase produces",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "number" },
    prepare({ title, subtitle }) {
      return { title, subtitle: subtitle ? `Phase ${subtitle}` : "" };
    },
  },
});
