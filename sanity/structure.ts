import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('ENC Agency')
    .items([
      S.documentTypeListItem('workProject').title('Work Projects'),
      S.documentTypeListItem('testimonial').title('Testimonials'),
      S.documentTypeListItem('blogPost').title('Blog Posts'),
      S.documentTypeListItem('faqItem').title('FAQ Items'),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('methodStep').title('Method Steps (Homepage)'),
      S.documentTypeListItem('methodPhase').title('Method Phases (/method page)'),
      S.divider(),
      S.documentTypeListItem('post').title('Legacy Posts'),
      S.documentTypeListItem('category').title('Legacy Categories'),
      S.documentTypeListItem('author').title('Legacy Authors'),
    ])
