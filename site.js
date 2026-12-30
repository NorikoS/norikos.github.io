// Formspree のフォームURL（受信先アドレスは Formspree 側で管理）
const FORM_ENDPOINT = "https://formspree.io/f/xkjbylan";

const form = document.getElementById("contact-form");
const out = document.getElementById("form-status");
const button = form.querySelector("button");
const ja = document.documentElement.lang === "ja";
const text = ja
  ? {
      subject: "ウェブサイトからのお問い合わせ",
      sending: "送信しています…",
      done: "お問い合わせを送信しました。ありがとうございます。",
      failed: "送信できませんでした。入力内容は残っています。時間をおいて、もう一度お試しください。",
      notReady: "申し訳ありません。お問い合わせの受付は準備中です。",
    }
  : {
      subject: "Website enquiry",
      sending: "Sending…",
      done: "Thank you. Your message has been sent.",
      failed: "Your message could not be sent. What you wrote is still here, so please try again later.",
      notReady: "Sorry, this form is not accepting enquiries yet.",
    };

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!FORM_ENDPOINT) {
    out.textContent = text.notReady;
    return;
  }
  const data = { _subject: text.subject };
  for (const f of form.querySelectorAll("input,select,textarea")) {
    // "email" という名前で送ると、届いたメールにそのまま返信できる
    data[f.id === "email" ? "email" : f.dataset.label] = f.value;
  }
  button.disabled = true;
  out.textContent = text.sending;
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    form.reset();
    out.textContent = text.done;
  } catch (err) {
    console.error(err);
    out.textContent = text.failed;
  } finally {
    button.disabled = false;
  }
});
