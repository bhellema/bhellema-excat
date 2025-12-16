/**
 * Block Parsers for Industrial Coatings Migration
 * These functions extract content and convert to block table format
 */

import { extractRichText, cleanupUrl } from './transformers.js';

/**
 * Parse hero-industrial block content
 */
export function parseHeroIndustrial(section) {
  const heroSection = section.querySelector('.h1-hero');
  if (!heroSection) return null;

  // Extract background image
  const bgImage = heroSection.querySelector('.h1-hero__full-image img');
  const bgImageSrc = bgImage ? bgImage.getAttribute('src') : '';

  // Extract heading
  const heading = heroSection.querySelector('.h1-hero__heading');
  const headingText = heading ? heading.textContent.trim() : '';

  // Extract description
  const description = heroSection.querySelector('.c-richtext-editor p');
  const descriptionText = description ? description.textContent.trim() : '';

  return {
    blockName: 'hero-industrial',
    rows: [
      [bgImageSrc, ''],
      [headingText, ''],
      [descriptionText, '']
    ]
  };
}

/**
 * Parse cards-division block content
 */
export function parseCardsDivision(section) {
  const cardSections = section.querySelectorAll('.column-control .row > div[class*="column-"]');
  const cards = [];

  cardSections.forEach(cardDiv => {
    // Extract image
    const img = cardDiv.querySelector('img');
    const imgSrc = img ? img.getAttribute('src') : '';
    const imgAlt = img ? img.getAttribute('alt') : '';

    // Extract heading and link
    const headingLink = cardDiv.querySelector('.text a');
    const heading = cardDiv.querySelector('.text .h3');
    const headingText = heading ? heading.textContent.trim().replace(/\n/g, ' ') : '';
    const linkUrl = headingLink ? headingLink.getAttribute('href') : '';

    // Extract description
    const paragraphs = cardDiv.querySelectorAll('.text p');
    let description = '';
    if (paragraphs.length > 1) {
      description = paragraphs[paragraphs.length - 1].textContent.trim();
    }

    if (imgSrc && headingText) {
      const contentColumn = linkUrl
        ? `**[${headingText}](${cleanupUrl(linkUrl)})**<br><br>${description}`
        : `**${headingText}**<br><br>${description}`;

      cards.push([
        `![${imgAlt}](${imgSrc})`,
        contentColumn
      ]);
    }
  });

  return {
    blockName: 'cards-division',
    rows: cards
  };
}

/**
 * Convert parsed block data to markdown table format
 */
export function blockToMarkdown(blockData) {
  if (!blockData || !blockData.rows || blockData.rows.length === 0) {
    return '';
  }

  const { blockName, rows } = blockData;

  // Create block header
  let markdown = `## ${blockName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}\n`;

  // Create table
  markdown += '| | |\n';
  markdown += '|---|---|\n';

  rows.forEach(row => {
    markdown += `| ${row[0]} | ${row[1]} |\n`;
  });

  markdown += '\n';

  return markdown;
}
