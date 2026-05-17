import { Hono } from "hono";

type Env = {
  BOT_TOKEN: string;
};

const app = new Hono<{ Bindings: Env }>();

/* =========================
   🎨 BRAND CONFIG
========================= */
const BRAND = {
  name: "SKHOLE O/L ASSISTANT",
  tagline: "Your Smart Study Companion",
  divider: "━━━━━━━━━━━━━━━━━━━",
};

/* =========================
   📚 PAST PAPERS DATA
========================= */
const PAST_PAPERS: Record<string, Record<string, string>> = {
  subject_english: {
    "2025":
      "BQACAgUAAxkBAAMaagotYb5QfJXvxDJiORTpGFLEkf8AAgMgAAIzBolXEMkbxl7cr0g7BA",
    "2024":
      "BQACAgUAAxkBAAMhagowrIqkKM6JQwXKKSLOJrxQMQYAAgIgAAIzBolXiO34AQJkA1A7BA",
    "2023":
      "BQACAgUAAxkBAAMjagoxSWfpvWJIVgABdWvytrnqv7dQAAIBIAACMwaJV1Vu2IB-cONROwQ",
    "2022":
      "BQACAgUAAxkBAAMragoxcttM0dcTIOwVugkwhfkuz1sAAyAAAjMGiVet1HCDzep9JDsE",
    "2021":
      "BQACAgUAAxkBAAMqagoxcjOqCULKWvn2pKgQAZBLwyUAAv8fAAIzBolXTqFGgx0DYvw7BA",
    "2020":
      "BQACAgUAAxkBAAMpagoxckhLkO0T86MhandxEuHaxBcAAv4fAAIzBolX8QABRtieM34yOwQ",
    "2019":
      "BQACAgUAAxkBAAMoagoxcgABMbbCtbMc5tDmIFpwQEyYAAL9HwACMwaJV7vcybQGJpxJOwQ",
    "2018":
      "BQACAgUAAxkBAAMnagoxcqMC9kZ5foF9Ab74EFOzFTIAAvwfAAIzBolXvHzf-UHjiT87BA",
    "2017":
      "BQACAgUAAxkBAAMmagoxcoOzwsrajsRg2C7llwhExg0AAvsfAAIzBolXpEqIbJbXfUM7BA",
    "2016":
      "BQACAgUAAxkBAAMlagoxcsbfARmhwFCYNd-l_d0n4qsAAvofAAIzBolXPid-rVmKd1M7BA",
    "2015":
      "BQACAgUAAxkBAAMkagoxcg_kKW8wwhJ_Q7zrzRSFTxkAAvkfAAIzBolXL8aYyaPLFKI7BA",
  },
  subject_sinhala: {
    "2025": "",
    "2024": "",
    "2023": "",
    "2022": "",
    "2021": "",
    "2020": "",
    "2019": "",
    "2018": "",
    "2017": "",
    "2016": "",
    "2015": "",
  },
  subject_tamil: {
    "2025": "",
    "2024": "",
    "2023": "",
    "2022": "",
    "2021": "",
    "2020": "",
    "2019": "",
    "2018": "",
    "2017": "",
    "2016": "",
    "2015": "",
  },
  subject_maths: {
    "2025": "BQACAgUAAxkBAANvago6CglqwDqhZUFg1uhMjS1pX-EAAs4fAAIzBolX4lItHyg8Ucc7BA",
    "2024": "BQACAgUAAxkBAANsago6Boz80O1LDd_vc7fjT2qaHzwAAssfAAIzBolX1WciFXPxvg87BA",
    "2023": "BQACAgUAAxkBAANuago6BtEfEJtTToPY9MAUq-3cxx8AAs0fAAIzBolXK_muSY5yBsU7BA",
    "2022": "BQACAgUAAxkBAANtago6BoY2dMGoaBT2zATrRc_DPF4AAswfAAIzBolXHK5NJ3aW45A7BA",
    "2021": "BQACAgUAAxkBAANrago6BrZnRPWD70BgiVpk0HS-s0UAAsofAAIzBolXR02vw1UAAcLtOwQ",
    "2020": "BQACAgUAAxkBAANqago6BrI6iM9mHECjb_9HcSmfNfQAAskfAAIzBolXDPfY0HVnwII7BA",
    "2019": "BQACAgUAAxkBAANpago6Bo8oiJlo1181cli0fcUFDUgAAsgfAAIzBolXG2TehPWZ3VU7BA",
    "2018": "BQACAgUAAxkBAANoago6BlY6Mf7h75YV_zfM4CiaOi4AAscfAAIzBolX7sojdsVYYIQ7BA",
    "2017": "BQACAgUAAxkBAANnago6Bl2tbeUN87FPsfYqEaKrh4QAAsYfAAIzBolX73lLvDHeaws7BA",
    "2016": "BQACAgUAAxkBAANmago6BrP8-WQ0pdvG433v0-iZjP0AAsUfAAIzBolX14PO0p-0xC87BA",
    "2015": "BQACAgUAAxkBAANlago6BmYbsBGjxpo2lxQTCB_OO-sAAsQfAAIzBolXfoSdiKA3Dwk7BA",
  },
  subject_science: {
    "2025": "",
    "2024": "",
    "2023": "",
    "2022": "",
    "2021": "",
    "2020": "",
    "2019": "",
    "2018": "",
    "2017": "",
    "2016": "",
    "2015": "",
  },
  subject_ict: {
    "2025": "BQACAgUAAxkBAANaago5V8c45WkVwHUBu0DnDUY6flwAAtkfAAIzBolXYGPRSxh3nX07BA",
    "2024": "BQACAgUAAxkBAANkago5W55oOb4Y85lg6PKPd98z7ZwAAtgfAAIzBolXybMdMsBSwbE7BA",
    "2023": "BQACAgUAAxkBAANjago5W6s9PnRmbW2ub656jUMRhjEAAtcfAAIzBolXUTyFNfrfNVg7BA",
    "2022": "BQACAgUAAxkBAANiago5W11S8RZMMYqlD56jHFKMhF0AAtUfAAIzBolXd8hB0mx9D-07BA",
    "2021": "BQACAgUAAxkBAANhago5W5Qzg8TD46gSlcrCDL97ocIAAtYfAAIzBolXV1AyU2ihA3g7BA",
    "2020": "BQACAgUAAxkBAANgago5W1bv7K__XL7fdiILZJhvDPkAAtQfAAIzBolXJDlxBHLw3J87BA",
    "2019": "BQACAgUAAxkBAANfago5W93XZ4eCzVnyjPjShuwHOBMAAtMfAAIzBolXBeVhWXpZdBA7BA",
    "2018": "BQACAgUAAxkBAANeago5W94ZzapxwJmSeetRQQqlLxAAAtIfAAIzBolXkm8R-DuYq4E7BA",
    "2017": "BQACAgUAAxkBAANdago5W2TDFyS9vL6pxM-uxKlLvyIAAtEfAAIzBolXVLUZ7CX2m7I7BA",
    "2016": "BQACAgUAAxkBAANcago5WzRm7hC8jw2yijJ37iwWXH4AAtAfAAIzBolXaZT40hNRBZg7BA",
    "2015": "BQACAgUAAxkBAANbago5W2_-kxm1gjIssNjGy1BuTaYAAs8fAAIzBolXkg70HwVm_x87BA",
  },
  subject_history: {
    "2025":
      "BQACAgUAAxkBAAM8ago21e-xt5QnICbjRb7v6x1W1-wAAvgfAAIzBolX83ABrHD51gw7BA",
    "2024": "BQACAgUAAxkBAANGago22Q_Bv7X5BQksdltkCgeWO0MAAvcfAAIzBolXVyfeTmmMaZQ7BA",
    "2023": "BQACAgUAAxkBAANFago22c6yuMYNKHmhJzqw9RiNu6sAAvYfAAIzBolXRYluBeIIXlE7BA",
    "2022": "BQACAgUAAxkBAANEago22YL7_LbBMlJvVCueizbAP90AAvUfAAIzBolX38tvcf_Pe9E7BA",
    "2021": "BQACAgUAAxkBAANDago22ffoPRHbFLY2tr8cvYaCcVcAAvQfAAIzBolXizbCT__yCJ47BA",
    "2020": "BQACAgUAAxkBAANBago22SEbFTKS1hKf6YGWyoFPbeMAAvIfAAIzBolXXeRQC5P4_0k7BA",
    "2019": "BQACAgUAAxkBAANAago22cTkvigyKu9V8OvmMcrnoVoAAvEfAAIzBolXlv25V6lj0Mw7BA",
    "2018": "BQACAgUAAxkBAAM_ago22QVpZkQ5kbAVrd2h3KMYYLsAAvAfAAIzBolXGkgETsB4A5g7BA",
    "2017": "BQACAgUAAxkBAANCago22dIniGZBV-WemkiT9ytE-Q0AAvMfAAIzBolXUj2lIw8mkMk7BA",
    "2016": "BQACAgUAAxkBAAM-ago22elb8jVZ4tuGnsVbbqnkv88AAu8fAAIzBolXX1G9Camx8bw7BA",
    "2015": "BQACAgUAAxkBAAM9ago22URVPK15JUltnoL6KmpDqAIAAu4fAAIzBolXH801AY0-a6g7BA",
  },
  subject_geography: {
    "2025": "BQACAgUAAxkBAANZago4oMRfsXskfwvxNdQCQz0h8XMAAuIfAAIzBolXhmWEzwkFIFY7BA",
    "2024": "BQACAgUAAxkBAANYago4oFM5bZyFm0ixDarHhAjAsjMAAuMfAAIzBolXGlEkSIBoh6w7BA",
    "2023": "BQACAgUAAxkBAANXago4oHcaHd25qqgLgdUIzfA5KkkAAuEfAAIzBolX3_egCaNIfvc7BA",
    "2022": "BQACAgUAAxkBAANWago4oKtc9jOBZE41D9sFaVWL5J0AAuAfAAIzBolXXQHddmglSnA7BA",
    "2021": "",
    "2020": "BQACAgUAAxkBAANVago4oJXpiJZKkqY2OnhCm10hUnoAAt8fAAIzBolXJY_fhVz1Iz87BA",
    "2019": "BQACAgUAAxkBAANUago4oAg6RbfHt4lyYtFgTifYw0EAAt4fAAIzBolXxUf-1kD6xyQ7BA",
    "2018": "BQACAgUAAxkBAANTago4oEcgMzRuKv04vJs9WD5NcGgAAt0fAAIzBolXKRr7KNkFKU87BA",
    "2017": "BQACAgUAAxkBAANSago4oCce-nSBslEqZCzT11H_SogAAtwfAAIzBolX_if0soLwQiE7BA",
    "2016": "BQACAgUAAxkBAANRago4oEzgzTnsjiGbSfVm19WKZlAAAtsfAAIzBolXfNbq7E3EAAEBOwQ",
    "2015": "BQACAgUAAxkBAANQago4oANORwABsq9MwfWnaqzfEQbRAALaHwACMwaJV7dWW2wj7RxVOwQ",
  },
  subject_buddhism: {
    "2025": "BQACAgUAAxkBAAN5ago6Gi3I1d6JPbtHqqtenmr5usYAAsMfAAIzBolXYoCKyatDp6c7BA",
    "2024": "BQACAgUAAxkBAAN4ago6GivK3_h3SqiOo1j8y6tXWA0AAsIfAAIzBolXkrG5T3sXRHM7BA",
    "2023": "BQACAgUAAxkBAAN3ago6GuAXIAZxHWZRLUrvStAtfi8AAsEfAAIzBolXhOXtFGChk8o7BA",
    "2022": "BQACAgUAAxkBAAN2ago6Gq5hbs-rf60-fBbRKackp3QAAsAfAAIzBolXWYvXhAJR_HM7BA",
    "2021": "BQACAgUAAxkBAAN1ago6Gq4fu4KbFc0e_EMhU_p69yoAAr8fAAIzBolXp6vivI32UsU7BA",
    "2020": "BQACAgUAAxkBAAN0ago6Gix7Ad3KJTqm4sZ49MRnl0kAAr4fAAIzBolXMnpQQpl1UnQ7BA",
    "2019": "BQACAgUAAxkBAANzago6GtMwEYvnHMQOQgSs1A_Fn1QAAr0fAAIzBolXi2CjjL8IA3g7BA",
    "2018": "BQACAgUAAxkBAANyago6GlKS8moym5cw3Uguei-USTYAArwfAAIzBolXy1AMP59uyCI7BA",
    "2017": "BQACAgUAAxkBAANxago6Gk3stgl_8eYGPyr3FrhurFMAArsfAAIzBolX3O6Qwba76t87BA",
    "2016": "BQACAgUAAxkBAANwago6Gpjm9uDotK0voWa3ECB7hzsAArofAAIzBolXlwEhacx2g3E7BA",
    "2015": "",
  },
  subject_health: {
    "2025": "",
    "2024": "BQACAgUAAxkBAANPago34lOtp1u7kUSZENq6iSLq0J0AAu0fAAIzBolX-KopH38MqME7BA",
    "2023": "BQACAgUAAxkBAANOago34t4p9Cs5j_wTQ8dS-1U2MrIAAuwfAAIzBolXSBeg6csfGNI7BA",
    "2022": "",
    "2021": "BQACAgUAAxkBAANNago34hFFc4u6HXgqR9rWlSDPQT8AAusfAAIzBolX091DaW3y5Sg7BA",
    "2020": "BQACAgUAAxkBAANMago34rtROHHwEFO5gZ2DmTfH03gAAuofAAIzBolXPBRCCRugJVw7BA",
    "2019": "BQACAgUAAxkBAANLago34urokUSoAYjNLy_5cRT8AAExAALpHwACMwaJV2QeCSZY6-y8OwQ",
    "2018": "BQACAgUAAxkBAANKago34gTJ1nSgDmR9YuyuiEuqimEAAugfAAIzBolXUVEpL8f02lk7BA",
    "2017": "BQACAgUAAxkBAANJago34qDuV3ittmOnq-d4vLQVieMAAucfAAIzBolX5KwKqCS3kA87BA",
    "2016": "BQACAgUAAxkBAANIago34st05MBh_bSjtPAuPgABE3bAAALmHwACMwaJVyFO3wABG5yRQzsE",
    "2015": "BQACAgUAAxkBAANHago34rSLtdapRASP7DryB-TsvnsAAuUfAAIzBolXwcWt3tsvm0w7BA",
  },
  subject_agriculture: {
    "2025": "",
    "2024": "",
    "2023": "",
    "2022": "",
    "2021": "",
    "2020": "",
    "2019": "",
    "2018": "",
    "2017": "",
    "2016": "",
    "2015": "",
  },
  subject_art: {
    "2025": "",
    "2024": "",
    "2023": "",
    "2022": "",
    "2021": "",
    "2020": "",
    "2019": "",
    "2018": "",
    "2017": "",
    "2016": "",
    "2015": "",
  },
  subject_music: {
    "2025": "",
    "2024": "",
    "2023": "",
    "2022": "",
    "2021": "",
    "2020": "",
    "2019": "",
    "2018": "",
    "2017": "",
    "2016": "",
    "2015": "",
  },
  subject_drama: {
    "2025": "",
    "2024": "",
    "2023": "",
    "2022": "",
    "2021": "",
    "2020": "",
    "2019": "",
    "2018": "",
    "2017": "",
    "2016": "",
    "2015": "",
  },
  subject_dancing: {
    "2025": "",
    "2024": "",
    "2023": "",
    "2022": "",
    "2021": "",
    "2020": "",
    "2019": "",
    "2018": "",
    "2017": "",
    "2016": "",
    "2015": "",
  },
};

/* =========================
   📚 DATA
========================= */
const RESOURCES = [
  [{ text: "📜 Past Papers", callback_data: "res_pastpapers" }],
  [{ text: "✅ Answer Papers", callback_data: "res_answerpapers" }],
  [{ text: "📖 Notes", callback_data: "res_notes" }],
  [{ text: "🗒️ Short Notes", callback_data: "res_shortnotes" }],
  [{ text: "👨‍🏫 Teacher's Guides", callback_data: "res_teachersguides" }],
  [{ text: "🏠 Back to Home", callback_data: "home" }],
];

const RESOURCE_LABELS: Record<string, string> = {
  res_pastpapers: "📜 Past Papers",
  res_answerpapers: "✅ Answer Papers",
  res_notes: "📖 Notes",
  res_shortnotes: "🗒️ Short Notes",
  res_teachersguides: "👨‍🏫 Teacher's Guides",
};

const SUBJECT_LABELS: Record<string, string> = {
  subject_english: "🇬🇧 English",
  subject_sinhala: "🇱🇰 Sinhala",
  subject_tamil: "🔤 Tamil",
  subject_maths: "➕ Maths",
  subject_science: "🔬 Science",
  subject_ict: "💻 ICT",
  subject_history: "🏛️ History",
  subject_geography: "🌍 Geography",
  subject_buddhism: "☸️ Buddhism",
  subject_health: "🏥 Health",
  subject_agriculture: "🌾 Agriculture",
  subject_art: "🎨 Art",
  subject_music: "🎵 Music",
  subject_drama: "🎭 Drama",
  subject_dancing: "💃 Dancing",
};

/* =========================
   🖼️ LOGO
========================= */
const LOGO_URL =
  "https://res.cloudinary.com/dcne6mxij/image/upload/v1779048070/skhole-logo_gbuhfb.jpg";

/* =========================
   🏠 HOME TEXT
========================= */
function HOME_TEXT() {
  return `✨ *${BRAND.name}* ✨\n\n🎓 _${BRAND.tagline}_\n\n${BRAND.divider}\n\n📌 Choose what you want to explore:\n\n👇 Start learning instantly`;
}

/* =========================
   🚀 WEBHOOK
========================= */
app.post("/webhook", async (c) => {
  const update = await c.req.json();
  const token = c.env.BOT_TOKEN;

  /* -------------------------
     MESSAGE HANDLER
  ------------------------- */
  if (update.message) {
    const chatId = update.message.chat.id;
    const text = update.message.text || "";

    if (text === "/start") {
      await sendHome(token, chatId);
    }
  }

  /* -------------------------
     CALLBACK HANDLER
  ------------------------- */
  if (update.callback_query) {
    const chatId = update.callback_query.message.chat.id;
    const messageId = update.callback_query.message.message_id;
    const callbackQueryId = update.callback_query.id;
    const data = update.callback_query.data as string;

    await answerCallbackQuery(token, callbackQueryId);

    /* HOME */
    if (data === "home") {
      await editMessageCaption(
        token,
        chatId,
        messageId,
        HOME_TEXT(),
        RESOURCES,
      );
    } else if (data.startsWith("paper__")) {
      /* YEAR SELECTED → send PDF e.g. paper__subject_english__2025 */
      const parts = data.split("__");
      const subject = parts[1];
      const year = parts[2];
      const subjectLabel = SUBJECT_LABELS[subject];
      const fileId = PAST_PAPERS[subject]?.[year];

      if (fileId) {
        await sendDocument(
          token,
          chatId,
          fileId,
          `📜 *${year} ${subjectLabel} Past Paper*\n\n${BRAND.divider}\n\n✅ Here is your paper! Good luck! 🍀`,
        );
      } else {
        await sendMessage(
          token,
          chatId,
          `⚠️ *${year} ${subjectLabel} Past Paper*\n\n${BRAND.divider}\n\n🚧 This paper is not available yet.\nCheck back soon!`,
        );
      }
    } else if (data.includes("__")) {
      /* SUBJECT SELECTED → show years or coming soon */
      const [resource, subject] = data.split("__");
      const resourceLabel = RESOURCE_LABELS[resource];
      const subjectLabel = SUBJECT_LABELS[subject];

      if (resource === "res_pastpapers") {
        const years = [
          "2025",
          "2024",
          "2023",
          "2022",
          "2021",
          "2020",
          "2019",
          "2018",
          "2017",
          "2016",
          "2015",
        ];
        const yearButtons: { text: string; callback_data: string }[][] = [];

        for (let i = 0; i < years.length; i += 3) {
          const row = years.slice(i, i + 3).map((year) => ({
            text: `📄 ${year}`,
            callback_data: `paper__${subject}__${year}`,
          }));
          yearButtons.push(row);
        }
        yearButtons.push([{ text: "🔙 Back", callback_data: resource }]);

        await editMessageCaption(
          token,
          chatId,
          messageId,
          `📜 *Past Papers*\n\n🎯 Subject: *${subjectLabel}*\n\n${BRAND.divider}\n\n📅 Select a year:`,
          yearButtons,
        );
      } else {
        await editMessageCaption(
          token,
          chatId,
          messageId,
          `📚 *${resourceLabel}*\n\n🎯 Subject: *${subjectLabel}*\n\n${BRAND.divider}\n\n🚀 Content is being prepared...`,
          [
            [{ text: "⬅️ Back to Resources", callback_data: resource }],
            [{ text: "🏠 Home", callback_data: "home" }],
          ],
        );
      }
    } else if (data.startsWith("res_")) {
      /* RESOURCE SELECTED → show subjects */
      const resourceLabel = RESOURCE_LABELS[data];

      await editMessageCaption(
        token,
        chatId,
        messageId,
        `📚 *${resourceLabel}*\n\n${BRAND.divider}\n\n🎯 Select your subject:`,
        [
          [{ text: "🇬🇧 English", callback_data: `${data}__subject_english` }],
          [{ text: "🇱🇰 Sinhala", callback_data: `${data}__subject_sinhala` }],
          [{ text: "🔤 Tamil", callback_data: `${data}__subject_tamil` }],
          [{ text: "➕ Maths", callback_data: `${data}__subject_maths` }],
          [{ text: "🔬 Science", callback_data: `${data}__subject_science` }],
          [{ text: "💻 ICT", callback_data: `${data}__subject_ict` }],
          [{ text: "🏛️ History", callback_data: `${data}__subject_history` }],
          [
            {
              text: "🌍 Geography",
              callback_data: `${data}__subject_geography`,
            },
          ],
          [{ text: "☸️ Buddhism", callback_data: `${data}__subject_buddhism` }],
          [{ text: "🏥 Health", callback_data: `${data}__subject_health` }],
          [
            {
              text: "🌾 Agriculture",
              callback_data: `${data}__subject_agriculture`,
            },
          ],
          [{ text: "🎨 Art", callback_data: `${data}__subject_art` }],
          [{ text: "🎵 Music", callback_data: `${data}__subject_music` }],
          [{ text: "🎭 Drama", callback_data: `${data}__subject_drama` }],
          [{ text: "💃 Dancing", callback_data: `${data}__subject_dancing` }],
          [{ text: "🔙 Back", callback_data: "home" }],
        ],
      );
    }
  }

  return c.text("OK");
});

/* =========================
   🏠 SEND HOME
========================= */
async function sendHome(token: string, chatId: number) {
  await sendPhoto(token, chatId, LOGO_URL, HOME_TEXT(), RESOURCES);
}

/* =========================
   📷 SEND PHOTO
========================= */
async function sendPhoto(
  token: string,
  chatId: number,
  photoUrl: string,
  caption: string,
  buttons: { text: string; callback_data: string }[][],
) {
  await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      photo: photoUrl,
      caption,
      parse_mode: "Markdown",
      reply_markup: { inline_keyboard: buttons },
    }),
  });
}

/* =========================
   📄 SEND DOCUMENT
========================= */
async function sendDocument(
  token: string,
  chatId: number,
  fileId: string,
  caption: string,
) {
  await fetch(`https://api.telegram.org/bot${token}/sendDocument`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      document: fileId,
      caption,
      parse_mode: "Markdown",
    }),
  });
}

/* =========================
   💬 SEND MESSAGE
========================= */
async function sendMessage(token: string, chatId: number, text: string) {
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "Markdown",
    }),
  });
}

/* =========================
   ✏️ EDIT CAPTION (for photo messages)
========================= */
async function editMessageCaption(
  token: string,
  chatId: number,
  messageId: number,
  caption: string,
  buttons: { text: string; callback_data: string }[][],
) {
  await fetch(`https://api.telegram.org/bot${token}/editMessageCaption`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      message_id: messageId,
      caption,
      parse_mode: "Markdown",
      reply_markup: { inline_keyboard: buttons },
    }),
  });
}

/* =========================
   👍 CALLBACK ACK
========================= */
async function answerCallbackQuery(token: string, callbackQueryId: string) {
  await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ callback_query_id: callbackQueryId }),
  });
}

/* =========================
   🚀 EXPORT
========================= */
export default app;
