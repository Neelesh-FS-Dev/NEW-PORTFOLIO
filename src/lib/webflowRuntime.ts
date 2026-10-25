import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Webflow looks for GSAP on the window and warns when it's missing, so expose the copy this app already bundles.
gsap.registerPlugin(ScrollTrigger);
Object.assign(window, { gsap, ScrollTrigger });

// Webflow's interaction runtime, the same scripts the original HTML pages load.
// Loaded on the home page only, so its animations run exactly as in the original.
const SCRIPTS: Array<{ src?: string; integrity?: string; inline?: string }> = [
  {
    "src": "https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js",
    "integrity": undefined
  },
  {
    "inline": "!function(o,c){var n=c.documentElement,t=\" w-mod-\";n.className+=t+\"js\",(\"ontouchstart\"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+\"touch\")}(window,document);"
  },
  {
    "src": "https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=69b747d3970e13a73927e483",
    "integrity": "sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0="
  },
  {
    "src": "/assets/js-webflow.schunk.f2efb3c5440a81cf.js",
    "integrity": "sha384-VK02VJvMib7ytrF5M2joPWNtDQs366FZgEQ5B+Iwnjx0WBnwQXfootyziSYxdrmS"
  },
  {
    "src": "/assets/webflow.schunk.4e38b05d0fef93ec.js",
    "integrity": "sha384-iNrFxDf3qWRd9lieP/mWxhLTJ9XymMEVv6anTBz4HJy4GE997CbaquP9gY82j4AT"
  },
  {
    "src": "/assets/webflow.schunk.dac51c455b7e76af.js",
    "integrity": "sha384-ZQ6U9fIU+7NO4yp5YptTIwCSqp+zvOO+9sjFM6NR3D4Ma7CCSf/lR7Ilthe4YRiw"
  },
  {
    "src": "/assets/webflow.342dad04.8150cb9c85385718.js",
    "integrity": "sha384-RleeIzcsAf+v292zw4bzb+HgZZA9vLiRI8eXwwO3tepGMkCUh151xrWKKrzdFyWq"
  }
];

// Adds the Webflow page flag, then loads the runtime scripts in order. The scripts load once: Webflow breaks if they run twice.
let loaded = false;

export function loadWebflowRuntime(pageId: string): () => void {
  const root = document.documentElement;
  root.dataset.wfPage = pageId;
  root.classList.add('w-mod-js');

  if (loaded) return () => {};
  loaded = true;

  const added: HTMLScriptElement[] = [];
  SCRIPTS.forEach(entry => {
    const script = document.createElement('script');
    script.async = false;
    if (entry.src) {
      script.src = entry.src;
      script.crossOrigin = 'anonymous';
      if (entry.integrity) script.integrity = entry.integrity;
    } else if (entry.inline) {
      script.textContent = entry.inline;
    }
    document.body.appendChild(script);
    added.push(script);
  });

  return () => {
    root.classList.remove('w-mod-js');
    added.forEach(script => script.remove());
  };
}
