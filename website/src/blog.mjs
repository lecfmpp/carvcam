// Blog: /blog/ and one page per post. A new post is a new entry at the TOP of `posts`.
// Facts come from the product docs (src/docs.mjs); update the post when the product changes.
//
// Every post needs: photos (assets/blog/, made with scripts/blog-images.mjs, descriptive file name and alt),
// visual blocks that fit the subject (table, compare, diagram, choose, steps, faq) instead of walls of text,
// and headings in order (h2, then h3).

const VCARVE = { name: "v-carved-wooden-house-number-sign", alt: "Wooden house number sign with V-carved serif numerals 1428, sharp corners and sloped walls", ai: true };
const FLAT = { name: "engraved-flat-bottom-wooden-name-tags", alt: "Six plywood name tags engraved with block letters that have flat bottoms: Ava, Ben, Clara, Dev, Ella and Finn", ai: true };
const INLAY = { name: "wood-inlay-walnut-cutting-board-maple-leaf", alt: "Walnut cutting board with a light wood maple leaf and the name Hartley set into it", ai: true };

export const posts = [
  {
    slug: "v-carve-vs-engraving-wooden-sign",
    title: "V-Carving vs Engraving a Wooden Sign: Which to Choose",
    short: "V-carving vs engraving a wooden sign",
    description: "Engraving cuts letters with a flat bottom. V-carving gives sharp corners and depth that follows the width. When to use each on your LongMill or AltMill, and which bit it takes.",
    date: "2026-12-31",
    cover: VCARVE,
    lead: "Engraving takes letters down into the board with a flat bottom. V-carving uses a pointed bit, so corners stay sharp and wider strokes go deeper. The bit you load decides which one you get.",
    body: [
      ["compare", [
        [VCARVE, "V-carve", "Sloped walls meet in a sharp line. Suits serif numbers and classic signs."],
        [FLAT, "Engraved", "Straight walls and a flat floor. Suits bold block letters."],
      ]],
      ["h2", "The short answer"],
      ["table", ["", "Engraved (flat bit)", "V-carve (V-bit)"], [
        ["What it looks like", "Flat bottom", "Sharp corners, depth follows the width"],
        ["Good for", "Most text and icons", "Classic signs, fine serif letters"],
        ["Bit", "1/8″ flat end mill", "V-bit, such as the 60° V-bit"],
        ["Depth setting", "Depth", "Max depth (V-carve)"],
      ]],
      ["h2", "How the two cuts differ"],
      ["diagram"],
      ["h2", "Which one for your sign?"],
      ["choose", [
        ["Choose V-carving when", ["Your letters have serifs or thin tips", "You want sharp inside corners", "You want wider strokes to look deeper", "You have a V-bit loaded"]],
        ["Choose engraving when", ["Your text is bold, or you are cutting icons", "You want one even depth", "You want a flat floor in every letter", "You have a flat end mill loaded"]],
      ]],
      ["p", "If a detail is thinner than the bit, CarvCAM says so and offers the fix, such as using a 1/16″ bit."],
      ["h2", "Switch between them in CarvCAM"],
      ["steps", [
        ["Select the item", "Click the text or shape on the board, or in Elements, to open its options."],
        ["Set the style", "Under **Style**, choose **Engraved**."],
        ["Pick the bit", "In **Wood & bit**, a flat end mill engraves. A V-bit turns the same item into a V-carve."],
        ["Set the depth", "With a V-bit the setting reads **Max depth (V-carve)**."],
      ]],
      ["screen", "design", "Designing name tags in CarvCAM, with the Style buttons and the Max depth (V-carve) slider in the right panel"],
      ["h2", "Other ways to make a name stand out"],
      ["table", ["Style", "What it does", "Use it for"], [
        ["Raised", "Lowers the background so the item stands up", "Bold names and logos"],
        ["Cut through", "Cuts all the way through along the inside of the shape", "Stencils, hanging holes"],
        ["V-carve inlay (Pro)", "A pocket in one board and a mirrored plug in a contrasting wood", "Two-tone designs"],
      ]],
      ["photo", INLAY, "Inlay: a contrasting wood set into the board."],
      ["p", "See the [cut styles guide](/docs/cut-styles/) and [V-carve inlay](/features/v-carve-inlay/), which includes a free example."],
      ["h2", "Common questions"],
      ["faq", [
        ["Can I V-carve without a V-bit?", "No. V-carving needs a V-bit, such as the 60° V-bit. Raised, Engraved, Cut through and Part work with a 1/8″ flat end mill."],
        ["How deep does a V-carve go?", "The bit goes deeper where lines are wider, up to the maximum depth you set. CarvCAM splits deep cuts into passes your bit can handle, based on the material."],
        ["Can one job use two bits?", "Yes. With Second bit on, CarvCAM engraves the fine details with the finer bit and the rest with the larger one, and asks for the change in the middle of the carve."],
        ["What if a letter is thinner than the bit?", "The panel says why and offers a fix, such as using a 1/16″ bit."],
      ]],
      ["h2", "Make the sign"],
      ["p", "Step by step, with screenshots: [make a wooden sign](/learn/make-a-wooden-sign-with-a-cnc/) or [V-carve a plaque](/learn/v-carve-a-house-number-plaque/). Feeds and speeds for your machine are filled in for you, as explained in [feeds and speeds](/features/feeds-and-speeds/)."],
    ],
  },
];

const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
const anchor = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function blogPages({ layout, at, href, asset, esc, md, shot, site, finalCta, faqLd }) {
  const url = (p) => `/blog/${p.slug}/`;
  const src = (img, w) => `/assets/blog/${img.name}-${w}.webp`;
  const img = (i, { eager = false, sizes = "(max-width: 760px) 100vw, 720px" } = {}) =>
    `<img src="${asset(src(i, 640))}" srcset="${asset(src(i, 640))} 640w, ${asset(src(i, 1280))} 1280w" sizes="${sizes}" width="1280" height="1600" alt="${esc(i.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const note = (i) => (i.ai ? ' <span class="post__ai">AI-generated image.</span>' : "");

  // Cross-section of both cuts, one narrow and one wide stroke each, drawn in the page (no image to load).
  const diagram = () => {
    const panel = (title, cuts, text, label) => `<svg viewBox="-2 0 304 205" role="img" aria-label="${label}"><text class="d-t" x="0" y="20">${title}</text><path class="d-wood" d="M0 40${cuts}H300V170H0Z"/><text class="d-s" x="0" y="196">${text}</text></svg>`;
    return `<figure class="post__diagram"><div>${panel("Flat end mill", "H45V85H85V40H165V85H255V40", "Same depth, flat floor", "Board cross-section: a flat end mill cuts a narrow and a wide stroke to the same depth, with flat floors")}${panel("V-bit", "H45L65 75L85 40H155L210 135L265 40", "Wider stroke, deeper cut", "Board cross-section: a V-bit cuts a wide stroke deeper than a narrow one, each ending in a point")}</div><figcaption>Cross-section of a narrow and a wide stroke.</figcaption></figure>`;
  };

  const block = ([type, a, b]) => {
    switch (type) {
      case "h2": return `<h2 id="${anchor(a)}">${esc(a)}</h2>`;
      case "p": return `<p>${md(a)}</p>`;
      case "table": return `<div class="post__table"><table class="dtable"><thead><tr>${a.map((c) => `<th>${md(c)}</th>`).join("")}</tr></thead><tbody>${b.map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "compare": return `<div class="post__compare">${a.map(([i, t, text], n) => `<figure>${img(i, { eager: n === 0, sizes: "(max-width: 640px) 100vw, 350px" })}<figcaption><b>${esc(t)}</b> ${esc(text)}${note(i)}</figcaption></figure>`).join("")}</div>`;
      case "photo": return `<figure class="post__photo">${img(a)}<figcaption>${esc(b)}${note(a)}</figcaption></figure>`;
      case "screen": return `<figure>${shot(a, b)}<figcaption>${esc(b)}.</figcaption></figure>`;
      case "diagram": return diagram();
      case "choose": return `<div class="post__choose">${a.map(([t, items]) => `<div><h3>${esc(t)}</h3><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>`;
      case "steps": return `<ol class="howto">${a.map(([t, text]) => `<li><h3>${esc(t)}</h3><p>${md(text)}</p></li>`).join("")}</ol>`;
      case "faq": return `<div class="faq">${a.map(([q, x]) => `<details><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join("")}</div>`;
      default: throw new Error(`blog: unknown block ${type}`);
    }
  };

  layout({
    path: at("/blog/"),
    title: "CarvCAM Blog: CNC Signs and Carving on LongMill and AltMill",
    description: "Practical articles about designing and carving wooden signs on the Sienci LongMill and AltMill.",
    crumbs: [["Home", "/"], ["Blog", "/blog/"]],
    body: `<section class="article"><div class="wrap"><h1>Blog</h1><p class="lede" style="max-width:640px">Designing and carving on the LongMill and AltMill.</p></div></section>
<section style="padding-top:24px"><div class="wrap"><div class="grid grid--3">${posts.map((p) => `<a class="card" href="${href(url(p))}"><div class="card__img"><img src="${asset(src(p.cover, 640))}" alt="${esc(p.cover.alt)}" loading="lazy" width="1280" height="1600" style="aspect-ratio:16/10;object-fit:cover"></div><span class="eyebrow">${day(p.date)}</span><h2 class="post__card">${esc(p.short)}</h2><p>${esc(p.description)}</p><span class="more">Read the article</span></a>`).join("")}</div></div></section>${finalCta()}`,
  });

  for (const p of posts) {
    const used = p.body.flatMap(([type, a]) => (type === "compare" ? a.map((x) => x[0]) : type === "photo" ? [a] : []));
    const og = `/assets/blog/${p.cover.name}-og.jpg`;
    const faq = p.body.find(([type]) => type === "faq");
    const org = { "@type": "Organization", name: "CarvCAM", url: site.url };
    layout({
      path: at(url(p)),
      title: `${p.title} | CarvCAM`,
      description: p.description,
      crumbs: [["Home", "/"], ["Blog", "/blog/"], [p.short, url(p)]],
      ogImage: { url: site.url + og, alt: p.cover.alt, width: 1200, height: 630 },
      images: used.map((i) => site.url + src(i, 1280)),
      lastmod: p.updated || p.date,
      schema: [
        { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.updated || p.date, image: used.map((i) => ({ "@type": "ImageObject", contentUrl: site.url + src(i, 1280), url: site.url + src(i, 1280), width: 1280, height: 1600, caption: i.alt, creditText: "CarvCAM", creator: org, copyrightNotice: "CarvCAM" })), mainEntityOfPage: site.url + url(p), author: org, publisher: org },
        ...(faq ? [faqLd(faq[1])] : []),
      ],
      body: `<article class="post"><header class="article"><div class="narrow post__col">
<span class="eyebrow">${day(p.date)}</span>
<h1>${esc(p.title)}</h1>
<p class="lede">${esc(p.lead)}</p>
<nav class="post__toc" aria-label="In this article"><ul>${p.body.filter(([type]) => type === "h2").map(([, t]) => `<li><a href="#${anchor(t)}">${esc(t)}</a></li>`).join("")}</ul></nav>
</div></header>
<div class="narrow post__col prose post__body">
${p.body.map(block).join("\n")}
</div></article>
${finalCta()}`,
    });
  }
}
