// GROQ queries — use these in server components or page.tsx
// e.g. const projects = await client.fetch(workProjectsQuery)

export const workProjectsQuery = `
  *[_type == "workProject"] | order(order asc) {
    _id,
    title,
    category,
    tagline,
    bgColor,
    darkText,
    services,
    "slug": slug.current,
    image
  }
`;

export const methodStepsQuery = `
  *[_type == "methodStep"] | order(order asc) {
    _id,
    number,
    title,
    description,
    linkLabel,
    linkHref
  }
`;

export const servicesQuery = `
  *[_type == "service"] | order(order asc) {
    _id,
    order,
    name
  }
`;

export const testimonialsQuery = `
  *[_type == "testimonial"] | order(order asc) {
    _id,
    quote,
    authorName,
    authorRole,
    company
  }
`;

export const faqQuery = `
  *[_type == "faqItem"] | order(order asc) {
    _id,
    question,
    answer
  }
`;

export const blogPostsQuery = `
  *[_type == "blogPost"] | order(publishedAt desc) [0...8] {
    _id,
    title,
    "date": coalesce(
      select(defined(publishedAt) => dateTime(publishedAt)),
      now()
    ),
    "slug": slug.current,
    category,
    image
  }
`;

export const allBlogPostsQuery = `
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    "date": coalesce(
      select(defined(publishedAt) => dateTime(publishedAt)),
      now()
    ),
    "slug": slug.current,
    category,
    image
  }
`;

export const workProjectBySlugQuery = `
  *[_type == "workProject" && slug.current == $slug][0] {
    _id, title, category, tagline, bgColor, darkText, services,
    "slug": slug.current, image, description
  }
`;

export const blogPostBySlugQuery = `
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id, title, category,
    "date": coalesce(
      select(defined(publishedAt) => dateTime(publishedAt)),
      now()
    ),
    "slug": slug.current, image, body
  }
`;

export const methodPhasesQuery = `
  *[_type == "methodPhase"] | order(order asc) {
    _id, order, number, title, headline, body, deliverables
  }
`;
