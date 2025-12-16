/**
 * Main Import Script for Industrial Coatings Pages
 * Usage: node tools/importer/import.js <url>
 */

import { parseHeroIndustrial, parseCardsDivision, blockToMarkdown } from './parsers.js';
import { transformPage } from './transformers.js';

/**
 * Main import function
 * @param {string} url - The URL to import
 * @param {Document} document - The parsed HTML document
 */
export async function importPage(url, document) {
  // Apply page transformations
  transformPage(document);

  // Get main content area
  const mainContent = document.querySelector('.main-content, main');
  if (!mainContent) {
    throw new Error('Could not find main content area');
  }

  // Parse sections
  const sections = mainContent.querySelectorAll('section');
  const blocks = [];

  sections.forEach((section, index) => {
    // Try to identify block type by class names
    if (section.classList.contains('h1-hero')) {
      const blockData = parseHeroIndustrial(section);
      if (blockData) blocks.push(blockData);
    } else if (section.classList.contains('column-control')) {
      const blockData = parseCardsDivision(section);
      if (blockData) blocks.push(blockData);
    }
  });

  // Generate markdown
  let markdown = '';

  // Add page title
  const title = document.querySelector('h1');
  if (title) {
    markdown += `# ${title.textContent.trim()}\n\n`;
  }

  // Add blocks
  blocks.forEach(block => {
    markdown += blockToMarkdown(block);
  });

  // Add metadata section
  markdown += '---\n\n';
  markdown += '## Metadata\n';

  const metaTitle = document.querySelector('meta[property="og:title"], title');
  const metaDescription = document.querySelector('meta[name="description"], meta[property="og:description"]');
  const metaRobots = document.querySelector('meta[name="robots"]');

  if (metaTitle) {
    markdown += `- Title: ${metaTitle.getAttribute('content') || metaTitle.textContent}\n`;
  }
  if (metaDescription) {
    markdown += `- Description: ${metaDescription.getAttribute('content')}\n`;
  }
  if (metaRobots) {
    markdown += `- Robots: ${metaRobots.getAttribute('content')}\n`;
  }

  return markdown;
}

export default importPage;
