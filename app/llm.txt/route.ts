import { getAllPostsInfo } from '../../lib/posts';
import { SITE_URL } from '../../lib/constants';

export async function GET() {
  const posts = await getAllPostsInfo();
  
  const header = `# sugitlab.dev

Blog by sugitlab (Sugit).

## Key Pages
- ${SITE_URL}/: Blog
- ${SITE_URL}/profile: About the author

## Recent Posts
`;

  const postsList = posts.map(post => `- [${post.title}](${SITE_URL}/posts/${post.slug})`).join('\n');

  return new Response(header + postsList, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
