import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const baseDir = path.join(process.cwd(), 'content/methodologies');

export interface TreeItem {
  name: string;
  path: string;
  type: 'file' | 'folder';
  children?: TreeItem[];
}

/**
 * NEW: Fetches all methodology summaries for /methodology/page.tsx
 * Scans for folders and looks for meta.md inside them.
 */
export function getAllMethodologies() {
  if (!fs.existsSync(baseDir)) return [];

  const folders = fs.readdirSync(baseDir).filter(item => 
    fs.statSync(path.join(baseDir, item)).isDirectory()
  );

  return folders.map(slug => {
    const metaPath = path.join(baseDir, slug, 'meta.md');
    let data: any = {};

    if (fs.existsSync(metaPath)) {
      const fileContents = fs.readFileSync(metaPath, 'utf8');
      data = matter(fileContents).data;
    }

    return {
      slug,
      title: data.title || slug.replace(/-/g, ' '),
      description: data.description || "No description provided.",
      thumbnail: data.thumbnail || "/images/placeholder.png",
      date: data.date || ""
    };
  });
}

/**
 * RESTORED: Recursively builds the file tree for the sidebar explorer
 */
export function getMethodologyTree(slug: string): TreeItem[] {
  const methodDir = path.join(baseDir, slug);
  if (!fs.existsSync(methodDir)) return [];
  
  const buildTree = (currentPath: string, relativePath: string = ''): TreeItem[] => {
    const items = fs.readdirSync(currentPath);
    // Filter out meta.md so it doesn't show up in the sidebar tree
    return items
      .filter(item => item !== 'meta.md')
      .map(item => {
        const fullPath = path.join(currentPath, item);
        const relItemPath = path.join(relativePath, item);
        const isDirectory = fs.statSync(fullPath).isDirectory();

        return {
          name: item.replace(/\.md$/, ''),
          path: relItemPath,
          type: isDirectory ? 'folder' : 'file',
          ...(isDirectory && { children: buildTree(fullPath, relItemPath) })
        };
      });
  };

  return buildTree(methodDir);
}

/**
 * RESTORED: Fetches the actual markdown content for the viewer
 */
export function getMethodologyContent(slug: string, filePath: string) {
  try {
    const fullPath = path.join(baseDir, slug, filePath.endsWith('.md') ? filePath : `${filePath}.md`);
    if (!fs.existsSync(fullPath)) return null;
    
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    return { metadata: data, content };
  } catch (e) {
    console.error(`Error reading methodology content: ${slug}/${filePath}`, e);
    return null;
  }
}

/**
 * NEW: Fetches all slug names (folder names) for generateStaticParams
 * Used by app/methodology/[slug]/page.tsx
 */
export function getAllMethodologySlugs() {
  if (!fs.existsSync(baseDir)) return [];

  // Read the directory and filter for folders only
  return fs.readdirSync(baseDir).filter(item => 
    fs.statSync(path.join(baseDir, item)).isDirectory()
  );
}
