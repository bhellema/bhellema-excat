/**
 * Page Transformers for Industrial Coatings Migration
 * These functions clean up and prepare HTML content for import
 */

/**
 * Main transformer - applies all cleanup transformations
 */
export function transformPage(document) {
  cleanupModals(document);
  cleanupNavigation(document);
  cleanupFooter(document);
  return document;
}

/**
 * Remove modal dialogs and overlays
 */
function cleanupModals(document) {
  const modals = document.querySelectorAll('.address-modal, .modal, [role="dialog"]');
  modals.forEach(modal => modal.remove());
}

/**
 * Remove header and navigation elements
 */
function cleanupNavigation(document) {
  const navElements = document.querySelectorAll('header, nav, .header, .utility__nav');
  navElements.forEach(nav => nav.remove());
}

/**
 * Remove footer elements
 */
function cleanupFooter(document) {
  const footers = document.querySelectorAll('footer, .footer');
  footers.forEach(footer => footer.remove());
}

/**
 * Extract text content from richtext editor divs
 */
export function extractRichText(element) {
  const richtext = element.querySelector('.c-richtext-editor');
  return richtext ? richtext.textContent.trim() : '';
}

/**
 * Clean up link URLs (convert relative to absolute, etc.)
 */
export function cleanupUrl(url, baseUrl = 'https://industrial.sherwin-williams.com') {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  if (url.startsWith('/')) return baseUrl + url;
  return url;
}
