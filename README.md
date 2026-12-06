# Elon Remover

A tiny Chrome extension (Manifest V3) that removes Elon Musk's posts, and his reposts, from your X timeline.

![Elon Musk's profile with Elon Remover on: only the ads are left](demo.jpg)

## Install

1. Clone or download this repository somewhere permanent.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the `extension` folder.
4. Open x.com.

## How it works

A content script runs on twitter.com and x.com, watches the timeline as it loads, and hides any post whose author is @elonmusk or that he reposted.

## License

MIT
