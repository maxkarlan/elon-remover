// Elon Remover Content Script

const TARGET_HANDLE = '@elonmusk';
const TARGET_HREF = '/elonmusk';

function removeElonPosts() {
  // Find all tweet articles
  const tweets = document.querySelectorAll('article[data-testid="tweet"]');

  tweets.forEach(tweet => {
    // Check if we've already processed this tweet to avoid unnecessary work
    if (tweet.classList.contains('elon-remover-checked')) {
      return;
    }

    // Check for the handle in links
    // X usually puts the handle in an anchor tag with href="/handle"
    const links = tweet.querySelectorAll('a');
    let isElon = false;

    for (const link of links) {
      const href = link.getAttribute('href');
      if (href && href.toLowerCase() === TARGET_HREF) {
        // Double check if this is the *author* of the tweet, not just a mention.
        // The author link usually is inside a User-Name div or similar context.
        // However, hiding any tweet *mentioning* him might be aggressive but effective.
        // For now, let's look for the specific structure that indicates the author.
        // The author link usually has a specific structure, but class names change.
        // A simple heuristic: if the link text contains the handle or name.

        // Better heuristic: The author link is usually one of the first links in the User-Name section.
        // Let's just check if the tweet *contains* a link to his profile that looks like a user handle.
        // To be safer, we can check if the link is inside the "User-Name" testid div.
        const userNameDiv = link.closest('[data-testid="User-Name"]');
        if (userNameDiv) {
          isElon = true;
          break;
        }
      }
    }

    // Check for Reposts
    // Look for the social context header (e.g. "Elon Musk reposted")
    if (!isElon) {
      const socialContext = tweet.querySelector('[data-testid="socialContext"]');
      if (socialContext) {
        const text = socialContext.textContent.toLowerCase();
        if (text.includes('elon musk') && (text.includes('reposted') || text.includes('retweeted'))) {
          isElon = true;
        }
      }
    }

    if (isElon) {
      // Hide the tweet
      // We can hide the article itself
      tweet.style.display = 'none';
      // Or add a class
      tweet.classList.add('elon-remover-hidden');
      console.log('Elon Remover: Hid a tweet.');
    }

    // Mark as checked
    tweet.classList.add('elon-remover-checked');
  });
}

// Run initially
removeElonPosts();

// Run on mutations
const observer = new MutationObserver((mutations) => {
  let shouldRun = false;
  for (const mutation of mutations) {
    if (mutation.addedNodes.length > 0) {
      shouldRun = true;
      break;
    }
  }

  if (shouldRun) {
    removeElonPosts();
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
