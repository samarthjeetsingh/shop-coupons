const SUPABASE_URL = "https://vlreotoboqgxrnmufyzr.supabase.co";
const SUPABASE_KEY = "sb_publishable_-oZtaR1kOCzH-LuP2wer3Q_hBlk2HQ_";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.getElementById("signup-form");
const btn = document.getElementById("submit-btn");
const errorBox = document.getElementById("error");

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  let code = "SW";
  for (const b of bytes) code += CHARS[b % CHARS.length];
  return code;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorBox.hidden = true;
  btn.disabled = true;

  const code = makeCode();
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const { error } = await db.from("coupons").insert({
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    code: code,
    expires_at: expires.toISOString(),
  });

  btn.disabled = false;

  if (error) {
    console.log(error);
    errorBox.textContent = error.code === "23505"
      ? "This number already has a coupon."
      : "Something went wrong. Please try again.";
    errorBox.hidden = false;
    return;
  }

  form.hidden = true;
  document.getElementById("code").textContent = code;
  document.getElementById("valid-till").textContent =
    "Valid till " + expires.toLocaleDateString("en-IN", {
      day: "numeric", month: "long", year: "numeric",
    });
  document.getElementById("result").hidden = false;
});