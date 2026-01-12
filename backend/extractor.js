import { Readability } from '@mozilla/readability';
import { JSDOM } from 'jsdom';
import fetch from 'node-fetch';

export async function extractArticle(url) {
  try {
    // Fetch the HTML content
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status}`);
    }

    const html = await response.text();
    const dom = new JSDOM(html, { url });
    const reader = new Readability(dom.window.document);
    const article = reader.parse();

    if (!article) {
      throw new Error('Could not parse article');
    }

    // Extract additional metadata
    const doc = dom.window.document;

    // Try to find a featured image
    let imageUrl = null;
    const ogImage = doc.querySelector('meta[property="og:image"]');
    const twitterImage = doc.querySelector('meta[name="twitter:image"]');

    if (ogImage) {
      imageUrl = ogImage.getAttribute('content');
    } else if (twitterImage) {
      imageUrl = twitterImage.getAttribute('content');
    } else if (article.siteName) {
      // Try to find first image in content
      const tempDom = new JSDOM(article.content);
      const firstImg = tempDom.window.document.querySelector('img');
      if (firstImg) {
        imageUrl = firstImg.getAttribute('src');
      }
    }

    // Make image URL absolute if it's relative
    if (imageUrl && !imageUrl.startsWith('http')) {
      imageUrl = new URL(imageUrl, url).href;
    }

    // Calculate reading time (average 200 words per minute)
    const wordCount = article.textContent.trim().split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200);

    return {
      title: article.title,
      content: article.content,
      excerpt: article.excerpt,
      author: article.byline,
      siteName: article.siteName,
      imageUrl,
      wordCount,
      readingTime
    };
  } catch (error) {
    console.error('Error extracting article:', error);
    throw error;
  }
}
