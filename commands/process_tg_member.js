/*CMD
  command: process_tg_member
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var amount = parseFloat(message);
var balance = Libs.ResourcesLib.userRes("balance");

// এডমিন প্যানেল থেকে ডাইনামিক রেট ও মেম্বার সংখ্যা নেওয়া হচ্ছে
var adminPrice10 = parseFloat(Bot.getProperty("tg_member_price_10", "500")); // ১০ টাকায় কত মেম্বার
var adminPrice5 = parseFloat(Bot.getProperty("tg_member_price_5", "250"));   // ৫ টাকায় কত মেম্বার (সর্বনিম্ন)

// ১টি মেম্বারের দাম হিসাব (১০ টাকা / এডমিন মেম্বার সংখ্যা)
var pricePerMember = 10.00 / adminPrice10; 
var totalCost = amount * pricePerMember;

// ================= VALIDATION CHECKING =================
// সর্বনিম্ন ২৫০ মেম্বার (৫ টাকা) চেক
if (isNaN(amount) || amount < adminPrice5) {
  var errorMinMsg = 
    "<b>╔═════ ❌ 𝑶𝑹𝑫𝑬𝑹 𝑭𝑨𝑰𝑳𝑬𝑫 ❌ ═════╗</b>\n\n" +
    "⚠️ <b>দুঃখিত! ভুল মেম্বার সংখ্যা দেওয়া হয়েছে।</b>\n\n" +
    "📊 <b>সর্বনিম্ন অর্ডার:</b> <code>" + adminPrice5 + " মেম্বার</code> (৫ টাকা)\n" +
    "👉 <i>অনুগ্রহ করে শুধুমাত্র সংখ্যাটি টাইপ করে পুনরায় চেষ্টা করুন।</i>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
    "🔙 <i>নিচের ব্যাক বাটনে ক্লিক করে প্রধান মেনুতে ফিরে যান।</i>";

  Bot.sendKeyboard("🔙 𝑩𝒂𝒄𝒌", errorMinMsg, {parse_mode: "html"});
  return;
}

// পর্যাপ্ত ব্যালেন্স আছে কি না চেক
if (balance.value() < totalCost) {
  var errorBalMsg = 
    "<b>╔═════ ❌ 𝑼𝑴𝑺𝑼𝑭𝑭𝑰𝑪𝑰𝑬𝑵𝑻 𝑩𝑨𝑳𝑨𝑵𝑪𝑬 ═════╗</b>\n\n" +
    "⚠️ <b>আপনার অ্যাকাউন্টে পর্যাপ্ত ব্যালেন্স নেই!</b>\n\n" +
    "💵 <b>প্রয়োজনীয় ব্যালেন্স:</b> <code>" + totalCost.toFixed(2) + " TK</code>\n" +
    "💳 <b>আপনার বর্তমান ব্যালেন্স:</b> <code>" + balance.value().toFixed(2) + " TK</code>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
    "💡 <i>টাকা ডিপোজিট করে পুনরায় অর্ডার সাবমিট করুন।</i>";

  Bot.sendKeyboard("🔙 𝑩𝒂𝒄𝒌", errorBalMsg, {parse_mode: "html"});
  return;
}

// ================= DEDUCT BALANCE =================
balance.add(-totalCost);

// ================= 📢 PREMIUM CHANNEL LOG =================
var channelLink = User.getProperty("tg_member_link");
var channelId = "@Bkash_Pay420"; 

var orderMsg = 
  "<b>╔═══════ 🔥 𝑴𝑬𝑴𝑩𝑬𝑹 𝑶𝑹𝑫𝑬𝑹 🔥 ═══════╗</b>\n\n" +
  "🔔 <b>𝑵𝒆𝒘 𝑶𝒓𝒅𝒆𝒓 𝑹𝒆𝒄𝒆𝒊𝒗𝒆𝒅! (⚡ Fast Speed)</b>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
  "👤 <b>𝑼𝒔𝒆𝒓 𝑵𝒂𝒎𝒆:</b> " + user.first_name + "\n" +
  "🆔 <b>𝑼𝒔𝒆𝒓 𝑰𝑫:</b> <code>" + user.telegramid + "</code>\n\n" +
  "🚀 <b>𝑺𝒆𝒓𝒗𝒊𝒄𝒆:</b> 𝑻𝒆𝒍𝒆𝒈𝒓𝒂𝒎 𝑴𝒆𝒎𝒃𝒆𝒓 𝑷𝒂𝒄𝒌\n" +
  "🔢 <b>𝑸𝒖𝒂𝒏𝒕𝒊𝒕𝒚:</b> <code>" + amount + " Members</code>\n" +
  "💰 <b>𝑻𝒐𝒕𝒂𝒍 𝑪𝒐𝒔𝒕:</b> <code>" + totalCost.toFixed(2) + " Taka</code>\n\n" +
  "🔗 <b>𝑻𝑨𝑹𝑮𝑬𝑻 𝑳𝑰𝑵𝑿:</b> " + channelLink + "\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "⏳ <i>এডমিন প্যানেল থেকে দ্রুত অর্ডারটি ডেলিভারি করুন।</i>\n\n" +
  "<b>╚═══════ 💎 𝑷𝑹𝑬𝑴𝑰𝑼𝑴 𝑳𝑶𝑮 ═══════╝</b>";

Api.sendMessage({
  chat_id: channelId,
  text: orderMsg,
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🤖 𝑶𝒑𝒆𝒏 𝑶𝒖𝒓 𝑩𝒐𝒕", url: "https://t.me/" + bot.name }]
    ]
  }
});

// ================= 👑 PREMIUM USER CONFIRMATION =================
var userMsg = 
  "<b>╔═══════ ✅ 𝑶𝑹𝑫𝑬𝑹 𝑺𝑼𝑩𝑴𝑰𝑻𝑻𝑬𝑫 ✅ ═══════╗</b>\n\n" +
  "🎉 <b>অভিনন্দন! আপনার অর্ডারটি সফলভাবে নেওয়া হয়েছে।</b>\n\n" +
  "💰 <b>মোট কর্তনকৃত ব্যালেন্স:</b> <code>" + totalCost.toFixed(2) + " Taka</code>\n" +
  "⏳ <b>ডেলিভারি সময়সীমা:</b> ১ থেকে ৫ ঘণ্টার মধ্যে ইনশাআল্লাহ্।\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "👇 <i>নিচের বাটনে ক্লিক করে লাইভ আপডেট ও পেমেন্ট প্রুফ দেখুন:</i>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
  "👑 <b>𝑷𝒐𝒘𝒆𝒓𝒆𝒅 𝑩𝒚 @devoloper54</b>\n\n" +
  "<b>╚═══════ 💎 𝑻𝑯𝑨𝑵𝑲 𝒀𝑶𝑼 💎 ═══════╝</b>";

Bot.sendKeyboard(
  "🔙 𝑩𝒂𝒄𝒌",
  userMsg,
  {
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [{ text: "📢 𝑽𝒊𝒆𝚠 𝑳𝒊𝒗𝒆 𝑹𝒆𝒒𝒖𝒆𝒔𝒕", url: "https://t.me/Bkash_Pay420" }]
      ]
    }
  }
);

