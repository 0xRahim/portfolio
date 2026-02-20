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

// Recursively builds the file tree
export function getMethodologyTree(slug: string): TreeItem[] {
  const methodDir = path.join(baseDir, slug);
  
  const buildTree = (currentPath: string, relativePath: string = ''): TreeItem[] => {
    const items = fs.readdirSync(currentPath);
    return items.map(item => {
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

export function getMethodologyContent(slug: string, filePath: string) {
  try {
    const fullPath = path.join(baseDir, slug, filePath.endsWith('.md') ? filePath : `${filePath}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    return { metadata: data, content };
  } catch (e) {
    return null;
  }
}