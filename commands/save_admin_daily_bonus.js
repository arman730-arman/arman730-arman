/*CMD
  command: save_admin_daily_bonus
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

if (user.telegramid != 7833766898) return; 

if (!message) {
  Bot.sendMessage("⚠️ অনুগ্রহ করে একটি সঠিক সংখ্যা লিখে পাঠান।");
  return;
}

var newBonus = parseFloat(message);

if (isNaN(newBonus) || newBonus < 0) {
  Bot.sendMessage("❌ <b>ভুল ইনপুট!</b> অনুগ্রহ করে শুধুমাত্র সঠিক সংখ্যা লিখে পুনরায় চেষ্টা করুন।");
  return;
}

// গলোবাল ডাটাবেজে ডেইলি বোনাস অ্যামাউন্ট সেভ
Bot.setProperty("global_daily_bonus", newBonus, "string");

var successText = 
  "<b>╔═════ ✅ 𝑼𝑷𝑫𝑨𝑻𝑬 𝑺𝑼𝑪𝑪𝑬𝑺𝑺𝑭𝑼𝑳 ═════╗</b>\n\n" +
  "🎁 <b>ডেইলি বোনাস সফলভাবে আপডেট করা হয়েছে!</b>\n\n" +
  "📊 <b>নতুন বোনাস রেট:</b> <code>" + newBonus.toFixed(2) + " TK</code> per Claim.\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━";

Bot.sendMessage(successText);

