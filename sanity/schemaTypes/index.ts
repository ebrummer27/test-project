import { type SchemaTypeDefinition } from 'sanity'

import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {authorType} from './authorType'

import { workProject }  from '../schemas/workProject'
import { testimonial }  from '../schemas/testimonial'
import { blogPost }     from '../schemas/blogPost'
import { faqItem }      from '../schemas/faqItem'
import { service }      from '../schemas/service'
import { methodStep }   from '../schemas/methodStep'
import { methodPhase }  from '../schemas/methodPhase'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Site content types
    workProject, testimonial, blogPost, faqItem, service, methodStep, methodPhase,
    // Legacy blog types
    blockContentType, categoryType, postType, authorType,
  ],
}
