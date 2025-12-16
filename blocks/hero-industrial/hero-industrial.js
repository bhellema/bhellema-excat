export default function decorate(block) {
  const [imageRow, headingRow, textRow] = [...block.children];

  // Extract and structure content
  const picture = imageRow?.querySelector('picture');
  const heading = headingRow?.querySelector('h1, h2, h3');
  const paragraph = textRow?.querySelector('p');

  // Clear the block
  block.innerHTML = '';

  // Add background image
  if (picture) {
    picture.classList.add('hero-industrial-background');
    block.appendChild(picture);
  }

  // Create content wrapper
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('hero-industrial-content');

  if (heading) {
    contentWrapper.appendChild(heading);
  }

  if (paragraph) {
    contentWrapper.appendChild(paragraph);
  }

  block.appendChild(contentWrapper);
}
