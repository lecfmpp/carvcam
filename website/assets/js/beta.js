// Beta sign-up wizard (/beta/): one step at a time, then one POST to Netlify Forms (form "beta").
// The whole form is in the static HTML so Netlify registers every field at deploy time.
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

const form = $("form[data-beta]");
if (form) {
  const steps = $$(".wiz__step", form);
  const dots = $$(".wiz__dot");
  const msg = $(".auth__msg", form);
  const next = $("[data-next]", form);
  const back = $("[data-back]", form);
  let at = 0;

  // Where the visitor came from (?ref=reddit in the invite link), so we can tell the channels apart.
  const ref = new URLSearchParams(location.search).get("ref");
  if (ref) form.elements.source.value = ref.slice(0, 60);

  const say = (text) => {
    msg.textContent = text;
    msg.hidden = !text;
  };

  // A step is ready when its required field has an answer (a ticked box, a picked option or some text).
  const ready = (step) => {
    const need = step.dataset.require;
    if (!need) return true;
    const inputs = $$(`[name="${need}"]`, step);
    if (need === "email") return inputs.some((i) => /\S+@\S+\.\S+/.test(i.value.trim()));
    return inputs.some((i) => (i.type === "checkbox" || i.type === "radio" ? i.checked : i.value.trim()));
  };

  const show = (i) => {
    at = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach((s, j) => (s.hidden = j !== at));
    dots.forEach((d, j) => {
      d.classList.toggle("on", j <= at);
      d.setAttribute("aria-current", j === at ? "step" : "false");
    });
    back.hidden = at === 0;
    next.textContent = at === steps.length - 1 ? "Join the waitlist" : "Continue";
    $("[data-count]", form).textContent = `Step ${at + 1} of ${steps.length}`;
    say("");
  };

  const go = (i) => {
    show(i);
    steps[at].querySelector("input:not([type=hidden]), textarea")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  back.addEventListener("click", () => go(at - 1));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!ready(steps[at])) return say(steps[at].dataset.requireMsg || "Pick an answer to continue.");
    if (at < steps.length - 1) return go(at + 1);

    next.disabled = true;
    next.textContent = "Sending…";
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      if (window.rastro) window.rastro("track", "beta_inscricao", { maquina: form.elements.machine.value, origem: form.elements.source.value || "direto" });
      form.hidden = true;
      $$(".wiz__dots, .lede, h1, .eyebrow").forEach((el) => !el.closest("[data-done]") && (el.hidden = true));
      $("[data-done]").hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      next.disabled = false;
      next.textContent = "Join the waitlist";
      say("Something went wrong sending your answers. Please try again in a moment.");
    }
  });

  show(0);
}
