import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/blogs');

/**
 * Fetches all posts for the blog list page
 */
export function getAllPosts() {
  const filenames = fs.readdirSync(postsDirectory);

  const posts = filenames
    .filter((filename) => filename.endsWith('.md'))
    .map((filename) => {
      const filePath = path.join(postsDirectory, filename);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(fileContents);
      console.log(data);


      return {
        slug: filename.replace(/\.md$/, ''),
        title: data.title || "Untitled",
        date: data.date || "2024-01-01",
        description: data.description || "",
        tags: data.tags || [],
        thumbnail: data.thumbnail || "./images/placeholder.png",
      };
    });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Fetches a single post by its slug for the individual post page
 */
export function getPostBySlug(slug: string) {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    
    const { data, content } = matter(fileContents);

    return {
      slug,
      content,
      title: data.title || "Untitled",
      date: data.date || "",
      description: data.description || "",
      tags: data.tags || [],
      thumbnail: data.thumbnail || "",
    };
  } catch (e) {
    console.error(`Error loading post: ${slug}`, e);
    return null;
  }
}