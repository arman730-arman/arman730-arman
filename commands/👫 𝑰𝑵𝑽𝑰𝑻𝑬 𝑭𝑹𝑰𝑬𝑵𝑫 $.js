/*CMD
  command: 👫 𝑰𝑵𝑽𝑰𝑻𝑬 𝑭𝑹𝑰𝑬𝑵𝑫 $
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// ================= GLOBAL REF BONUS CONNECT =================
var perref = parseFloat(Bot.getProperty("global_ref_amount", "2")); 

// ================= BAN CHECK =================
let banStat = Bot.getProperty(user.telegramid + "?Ban");

if (banStat == "ban") {
  Api.sendPhoto({
    photo: "https://i.postimg.cc/6pScPtP3/file-000000006ae471fa8f8313be37c8ebcf.png",
    caption:
      "<b>╔═══════ 🚫 𝑨𝑪𝑪𝑬𝑺𝑺 𝑫𝑬𝑵𝑰𝑬𝑫 🚫 ═══════╗</b>\n\n" +
      "⛔ <b>দুঃখিত! আপনি এই বট থেকে ব্যান হয়েছেন!</b>\n\n" +
      "<b>╚══════════════════════════════╝</b>",
    parse_mode: "html"
  });
  return;
}

// ================= REF DATA =================
let invLink = RefLib.getRefLink(bot.name, "Bot");
let totalRef = Libs.ReferralLib.getRefCount();
let totalEarn = totalRef * perref;

// ================= CLEAN PREMIUM INVITE UI =================
Api.sendPhoto({
  photo: "https://i.postimg.cc/6pScPtP3/file-000000006ae471fa8f8313be37c8ebcf.png", 

  caption:
    "<b>╔═══════ 🌸 𝑺𝑶𝑪𝑰𝑨𝑳 𝑳𝑰𝑿𝑬 𝑩𝑶𝑻 🌸 ═══════╗</b>\n\n" +
    "✨ ━━━━━━ 𝑹𝑬𝑭𝑬𝑹 𝑺𝑻𝑨𝑻𝑺 ━━━━━━ ✨\n\n" +
    "👥 <b>𝑴𝒐𝒕 𝑹𝒆𝒇𝒆𝒓:</b> <code>" + totalRef + " User</code>\n" +
    "💰 <b>𝑴𝒐𝒕 𝑰𝒏𝒄𝒐𝒎𝒆:</b> <code>" + totalEarn.toFixed(2) + " Taka</code>\n" +
    "🎁 <b>𝑷𝒆𝒓 𝑹𝒆𝒇𝒆𝒓:</b> <code>" + perref.toFixed(2) + " Taka</code>\n\n" +
    "🔗 <b>𝒀𝒐𝒖𝒓 𝑰𝒏𝒗𝒊𝒕𝒆 𝑳𝒊𝒏𝒌:</b>\n" +
    "<code>" + invLink + "</code>\n\n" +
    "👑 <b>𝑷𝒐𝒘𝒆𝒓𝒆𝒅 𝑩𝒚 @devoloper54</b>\n" +
    "<b>╚═══════ 💎 𝑰𝑵𝑽𝑰𝑻𝑬 𝑺𝒀𝑺𝑻𝑬𝑴 💎 ═══════╝</b>",

  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "🚀✨ 𝑺𝑯𝑨𝑹𝑬 & 𝑬𝑨𝑹𝑵 (𝑺𝒉𝒂𝒓𝒆 𝑳𝒊𝒏𝒌) ✨🚀",
          url: "https://t.me/share/url?url=" + invLink
        }
      ]
    ]
  }
});

