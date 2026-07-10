/*CMD
  command: save_admin_ref_amount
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

if (user.telegramid != 7833766898) return; // এডমিন ভেরিফিকেশন

if (!message) {
  Bot.sendMessage("⚠️ অনুগ্রহ করে একটি সঠিক সংখ্যা লিখে পাঠান।");
  return;
}

// ইনপুটটি সংখ্যা কি না তা যাচাই করা হচ্ছে
var newAmount = parseFloat(message);

if (isNaN(newAmount) || newAmount < 0) {
  Bot.sendMessage("❌ <b>ভুল ইনপুট!</b> অনুগ্রহ করে শুধুমাত্র সঠিক সংখ্যা লিখে পুনরায় চেষ্টা করুন।");
  return;
}

// বটের গ্লোবাল ডাটাবেজে নতুন রেফার অ্যামাউন্ট সেভ করা হচ্ছে
Bot.setProperty("global_ref_amount", newAmount, "integer");

// এডমিনকে সফলতার কনফার্মেশন মেসেজ
var successText = 
  "<b>╔═════ ✅ 𝑼𝑷𝑫𝑨𝑻𝑬 𝑺𝑼𝑪𝑪𝑬𝑺𝑺𝑭𝑼𝑳 ═════╗</b>\n\n" +
  "💰 <b>রেফার বোনাস সফলভাবে আপডেট করা হয়েছে!</b>\n\n" +
  "📊 <b>নতুন বোনাস রেট:</b> <code>" + newAmount.toFixed(2) + " TK</code> per Refer.\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "👉 <i>এখন থেকে নতুন কোনো ইউজার জয়েন করলে রেফারকারী এই অ্যামাউন্টটি পাবেন।</i>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━";

Bot.sendMessage(successText);

