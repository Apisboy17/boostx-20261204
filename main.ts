import { readFile, writeFile } from 'fs/promises';
import { join, resolve } from 'path';

async function main() {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '.';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const inputPath = resolve(botDir, 'POSTS.json');
  const outputPath = resolve(outputDir, 'POSTS.json');
  const data = await readFile(inputPath, 'utf-8');
  const posts = JSON.parse(data);

  console.log('Copying POSTS.json and printing links');

  await writeFile(outputPath, data, 'utf-8');
  if (Array.isArray(posts.posts)) {
    for (const link of posts.posts) {
      console.log(link);
    }
  console.log(`Total: ${posts.posts.length} post`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
