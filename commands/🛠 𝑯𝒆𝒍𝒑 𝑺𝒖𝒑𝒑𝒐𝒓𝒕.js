/*CMD
  command: 🛠 𝑯𝒆𝒍𝒑 𝑺𝒖𝒑𝒑𝒐𝒓𝒕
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

var totalRef = Libs.ReferralLib.getRefCount() || 0;

// ================= REF CHECK =================
if (totalRef < 10) {

Api.sendMessage({
text:
"<b>╔══❖ 🔒 𝑺𝑼𝑷𝑷𝑶𝑹𝑻 𝑳𝑶𝑪𝑲𝑬𝑫 🔒 ❖══╗</b>\n\n" +

  "⚠️ Support Admin এর সাথে যোগাযোগ করতে হলে\n" +
  "আপনার কমপক্ষে <b>10 টি Referral</b> থাকতে হবে।\n\n" +

  "👥 Your Referral: <b>" + totalRef + "</b>\n" +
  "🎯 Required Referral: <b>10</b>\n\n" +

  "🚀 আরো " + (10 - totalRef) + " টি Referral Complete করুন\n" +
  "তারপর Support Unlock হবে।",

parse_mode: "html"

});

return;
}

// ================= HELP & SUPPORT SYSTEM =================

Api.sendMessage({
text:
"<b>╔══❖ 🌸 𝑯𝑬𝑳𝑷 & 𝑺𝑼𝑷𝑷𝑶𝑹𝑻 🌸 ❖══╗</b>\n\n" +

"👋 <i>আপনার যেকোনো সমস্যা বা জিজ্ঞাসার জন্য আমাদের সাপোর্ট টিম প্রস্তুত রয়েছে।</i>\n\n" +

"💬 <b>যোগাযোগের নিয়ম:</b>\n" +
"┗➤ নিচের Contact Admin বাটনে ক্লিক করুন\n" +
"┗➤ বিস্তারিত সমস্যা লিখে পাঠান\n\n" +

"⏰ <b>Support Access Unlocked</b>\n" +
"👥 Referral Count: <b>" + totalRef + "</b>\n\n" +

"━━━━━━━━━━━━━━━━━━━━\n" +
"⚠️ <i>ফেক রিপোর্ট করলে অ্যাকাউন্ট ব্যান হতে পারে।</i>\n" +
"━━━━━━━━━━━━━━━━━━━━\n\n" +

"<b>╚══❖ 💎 𝑺𝑶𝑪𝑰𝑨𝑳 𝑳𝑰𝑲𝑬 𝑩𝑶𝑻 💎 ❖══╝</b>",

parse_mode: "html",

reply_markup: {
inline_keyboard: [
[
{
text: "💬 𝑪𝒐𝒏𝒕𝒂𝒄𝒕 𝑨𝒅𝒎𝒊𝒏",
url: "https://t.me/devoloper54"
}
]
]
}
});
