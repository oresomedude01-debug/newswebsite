import { groq } from 'next-sanity';

export const ALL_POSTS_QUERY = groq`*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  mainImage,
  excerpt,
  publishedAt,
  author-> {
    name,
    image
  },
  categories[]-> {
    title
  }
}`;

export const POST_QUERY = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  mainImage,
  body,
  publishedAt,
  author-> {
    name,
    image
  },
  categories[]-> {
    title
  }
}`;

export const CATEGORIES_QUERY = groq`*[_type == "category"] {
  _id,
  title,
  slug
}`;
