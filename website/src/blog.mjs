// Blog: /blog/ and one page per post. A new post is a new entry at the TOP of `posts`.
// Facts come from the product docs (src/docs.mjs); update the post when the product changes.

export const posts = [
  {
    slug: "v-carve-vs-engraving-wooden-sign",
    title: "V-Carving vs Engraving a Wooden Sign: Which to Choose",
    short: "V-carving vs engraving a wooden sign",
    description: "Engraving cuts letters with a flat bottom. V-carving gives sharp corners and depth that follows the width. When to use each on your LongMill or AltMill, and which bit it takes.",
    date: "2026-12-31",
    shot: ["design", "A sign being designed in CarvCAM, with the board preview showing the carved wood"],
    lead: "Engraving takes letters down into the board with a flat bottom. V-carving uses a pointed bit, so corners stay sharp and wider strokes go deeper. The bit you load decides which one you get.",
    body: [
      ["h2", "The short answer"],
      ["table", ["", "Engraved (flat bit)", "V-carve (V-bit)"], [
        ["What it looks like", "Flat bottom", "Sharp corners, depth follows the width"],
        ["Good for", "Most text and icons", "Classic signs, fine serif letters"],
        ["Bit", "1/8″ flat end mill", "V-bit, such as the 60° V-bit"],
        ["Depth setting", "Depth", "Max depth (V-carve)"],
      ]],
      ["h2", "Choose V-carving for fine serif letters"],
      ["p", "A V-bit ends in a point, so it can finish the corners and thin tips of serif letters. The bit goes deeper where a line is wider, up to the maximum depth you set."],
      ["h2", "Choose engraving for bold text and icons"],
      ["p", "A flat end mill leaves an even floor at the depth you choose. It is the usual choice for most text and icons. If a detail is thinner than the bit, CarvCAM says so and offers the fix, such as using a 1/16″ bit."],
      ["h2", "Two other ways to make a name stand out"],
      ["p", "**Raised** lowers the background around the item so it stands up, which suits bold names and logos. **Cut through** goes all the way through along the inside of the shape and leaves a hole, for stencils and hanging holes. Both work with a 1/8″ flat end mill."],
      ["p", "A V-bit also makes inlays: a pocket in one board and a mirrored plug in a contrasting wood. See [V-carve inlay](/features/v-carve-inlay/) (a Pro tool, with a free example)."],
      ["h2", "How to switch in CarvCAM"],
      ["p", "Choose the item's **Style** in its options. With **Engraved** selected, pick a V-bit in **Wood & bit** and it becomes a V-carve. The full list of styles is in the [cut styles guide](/docs/cut-styles/)."],
      ["h2", "Make the sign"],
      ["p", "Step by step, with screenshots: [make a wooden sign](/learn/make-a-wooden-sign-with-a-cnc/) or [V-carve a plaque](/learn/v-carve-a-house-number-plaque/). Feeds and speeds for your machine are filled in for you, as explained in [feeds and speeds](/features/feeds-and-speeds/)."],
    ],
  },
];

const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export function blogPages({ layout, at, href, asset, esc, md, shot, site, finalCta }) {
  const url = (p) => `/blog/${p.slug}/`;
  const block = ([type, a, b]) =>
    type === "h2" ? `<h2>${esc(a)}</h2>`
    : type === "p" ? `<p>${md(a)}</p>`
    : `<div style="overflow-x:auto"><table class="dtable"><thead><tr>${a.map((c) => `<th>${md(c)}</th>`).join("")}</tr></thead><tbody>${b.map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  layout({
    path: at("/blog/"),
    title: "CarvCAM Blog: CNC Signs and Carving on LongMill and AltMill",
    description: "Practical articles about designing and carving wooden signs on the Sienci LongMill and AltMill.",
    crumbs: [["Home", "/"], ["Blog", "/blog/"]],
    body: `<section class="article"><div class="wrap"><h1>Blog</h1><p class="lede" style="max-width:640px">Designing and carving on the LongMill and AltMill.</p></div></section>
<section style="padding-top:24px"><div class="wrap"><div class="grid grid--3">${posts.map((p) => `<a class="card" href="${href(url(p))}"><div class="card__img"><img src="${asset(`/assets/screens/${p.shot[0]}-800.webp`)}" alt="" loading="lazy" width="800" height="500"></div><span class="eyebrow">${day(p.date)}</span><h3>${esc(p.short)}</h3><p>${esc(p.description)}</p><span class="more">Read the article</span></a>`).join("")}</div></div></section>${finalCta()}`,
  });

  for (const p of posts) {
    layout({
      path: at(url(p)),
      title: `${p.title} | CarvCAM`,
      description: p.description,
      crumbs: [["Home", "/"], ["Blog", "/blog/"], [p.short, url(p)]],
      schema: [{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.updated || p.date, image: `${site.url}/assets/screens/${p.shot[0]}.webp`, mainEntityOfPage: site.url + url(p), author: { "@type": "Organization", name: "CarvCAM", url: site.url }, publisher: { "@type": "Organization", name: "CarvCAM", url: site.url } }],
      body: `<section class="article"><div class="narrow">
<span class="eyebrow">${day(p.date)}</span>
<h1 style="margin-top:12px">${esc(p.title)}</h1>
<p class="lede">${esc(p.lead)}</p>
</div></section>
<section style="padding-top:8px"><div class="narrow prose">
${shot(...p.shot, { eager: true })}
${p.body.map(block).join("\n")}
</div></section>
${finalCta()}`,
    });
  }
}
