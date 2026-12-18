// Beta waitlist: /beta/ is a short step-by-step form for LongMill and AltMill owners who want to test
// CarvCAM before launch. While CarvCAM is in private beta, downloads and the web app are closed and every
// call to action on the site lands here. No account needed. Answers go to Netlify Forms (form "beta"), so the form has
// to be in the static HTML with every field; assets/js/beta.js only shows one step at a time and posts it.

const chip = (name, value, label, type = "checkbox") =>
  `<label class="chip"><input type="${type}" name="${name}" value="${value}"><span>${label}</span></label>`;
const chips = (name, items, type) => `<div class="chips">${items.map(([v, l]) => chip(name, v, l, type)).join("")}</div>`;
const choices = (name, items, cls = "") =>
  `<div class="choices${cls}">${items.map(([v, l, d]) => `<label class="choice${d ? "" : " choice--sm"}"><input type="radio" name="${name}" value="${v}"><span><b>${l}</b>${d ? `<small>${d}</small>` : ""}</span></label>`).join("")}</div>`;
const field = (label, input, hint = "") => `<label class="field"><span>${label}</span>${input}${hint ? `<small>${hint}</small>` : ""}</label>`;

const MACHINES = [
  ["longmill_mk2", "LongMill MK2 / MK2.5"],
  ["longmill_mk3", "LongMill MK3"],
  ["altmill_2x4", "AltMill 2×4"],
  ["altmill_4x4", "AltMill 4×4"],
  ["altmill_4x8", "AltMill 4×8"],
  ["buying", "Getting one soon"],
];
const COMPUTERS = [["windows", "Windows"], ["mac", "Mac"], ["linux", "Linux"], ["raspberry_pi", "Raspberry Pi"]];
const MAKES = [
  ["signs", "Signs & lettering"],
  ["plaques", "Plaques & awards"],
  ["names_gifts", "Name signs & personalized gifts"],
  ["relief", "3D relief carving"],
  ["inlays", "Inlays"],
  ["boards_trays", "Cutting boards & trays"],
  ["furniture", "Furniture & cabinet parts"],
  ["other", "Something else"],
];
const SELLS = [
  ["hobby", "For myself", "Projects, gifts, learning the craft"],
  ["side", "Side business", "I sell some of what I make"],
  ["business", "Full-time business", "CNC work is how I make a living"],
];
// Where it hurts today, in plain words. No product names: CarvCAM is one more option, not a replacement pitch.
const PAINS = [
  ["design", "Designing text and shapes"],
  ["toolpaths", "Turning a design into toolpaths"],
  ["feeds", "Picking feeds, speeds and depths"],
  ["setup", "Zeroing, bit changes and running the job"],
  ["programs", "Moving between several programs"],
  ["learning", "Learning curve"],
  ["cost", "Cost of software"],
  ["platform", "Software that doesn't run on my computer"],
];

export function betaPage({ layout, at, href, asset, esc }) {
  const step = (title, lede, inner, require = "", requireMsg = "") =>
    `<fieldset class="wiz__step"${require ? ` data-require="${require}" data-require-msg="${esc(requireMsg)}"` : ""}><legend><h2>${title}</h2></legend><p class="lede">${lede}</p>${inner}</fieldset>`;
  const steps = [
    step("Which machine do you have?", "CarvCAM runs the LongMill and the AltMill.", `${choices("machine", MACHINES, " choices--grid")}
<h3>Which computer runs your machine?</h3>${chips("computer[]", COMPUTERS)}`, "machine", "Pick your machine to continue."),
    step("What do you make?", "Pick everything you carve, or want to.", `${chips("makes[]", MAKES)}
<h3>Who is it for?</h3>${choices("purpose", SELLS)}`, "makes[]", "Pick at least one."),
    step("What slows you down today?", "Getting from an idea to a finished cut. Pick what applies, then tell us in your own words.", `${chips("pain[]", PAINS)}
${field("What's the hardest part right now?", `<textarea name="hardest_part" rows="4" placeholder="e.g. getting lettering to carve the way it looks on screen"></textarea>`)}`, "hardest_part", "Tell us in a sentence or two. It's the answer we read first."),
    step("The beta", "Free Pro access for the whole beta. In return, we'd love your honest take.", `<label class="choice"><input type="checkbox" name="projects_commit" value="yes"><span><b>I can make 2 or 3 real projects in CarvCAM over the next month</b></span></label>
<label class="choice"><input type="checkbox" name="call_ok" value="yes"><span><b>I'm open to a 20-minute call about how it went</b><small>Optional</small></span></label>
${field("Where can we see your work?", `<input name="work_link" placeholder="Instagram, Etsy, YouTube, a website…">`, "Optional.")}`, "projects_commit", "Tick the first box to join the waitlist."),
    step("Where should we send your invite?", "When your invite is ready, we'll e-mail you the download link and your Pro access.", `<div class="row2">${field("Name", `<input class="rastro-mask" name="name" autocomplete="name">`)}
${field("E-mail", `<input class="rastro-mask" name="email" type="email" autocomplete="email">`)}</div>
${field("Anything else we should know?", `<textarea name="notes" rows="3"></textarea>`, "Optional.")}`, "email", "Add your e-mail so we can send the invite."),
  ];

  layout({
    path: at("/beta/"),
    title: "Join the CarvCAM beta waitlist | CarvCAM",
    description: "CarvCAM is in private beta. Join the waitlist to test it on your LongMill or AltMill before launch, with free Pro access during the beta.",
    body: `<section class="wiz"><div class="narrow">
<p class="eyebrow">Private beta</p>
<h1>Join the CarvCAM beta waitlist</h1>
<p class="lede">Design, prepare and carve signs on your LongMill or AltMill, all from one window. CarvCAM is in private beta: downloads and the web app are closed while we work with a small group of owners, beginners included. Join the waitlist and we'll invite people in waves.</p>
<ol class="wiz__dots" aria-label="Progress">${steps.map((_, i) => `<li class="wiz__dot">${i + 1}</li>`).join("")}</ol>
<form class="wiz__form" name="beta" method="POST" data-netlify="true" netlify-honeypot="bot-field" data-beta novalidate>
<input type="hidden" name="subject" value="New CarvCAM beta waitlist sign-up">
<input type="hidden" name="source" value="">
<p class="hp" hidden><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
<p class="wiz__count" data-count></p>
${steps.join("\n")}
<p class="auth__msg" role="alert" hidden></p>
<div class="wiz__nav"><button type="button" class="btn" data-back hidden>Back</button><button class="btn btn--primary" type="submit" data-next>Continue</button></div>
</form>
<div class="beta__done" data-done hidden>
<h2>You're on the waitlist 🎉</h2>
<p class="lede">Thanks for joining. We'll e-mail you when your invite is ready, with your download link and Pro access.</p>
<p><a class="btn" href="${href("/")}">Back to carvcam.com</a></p>
</div>
<p class="beta__fine">CarvCAM is an independent project. It is not made by or affiliated with Sienci Labs. LongMill and AltMill are trademarks of Sienci Labs.</p>
</div></section>
<script type="module" src="${asset("/assets/js/beta.js")}"></script>`,
  });
}
