/*CMD
  command: admin_set_ref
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

// নিরাপত্তা নিশ্চিত করতে এডমিন আইডি চেক
if (user.telegramid != 7833766898) { 
  Bot.sendMessage("❌ 𝑨𝒄𝒄𝒆𝒔𝒔 𝑫𝒆𝒏𝒊𝒆𝒅!");
  return;
}

// এডমিনের কাছ থেকে ইনপুট নেওয়ার জন্য মেসেজ
var promptText = 
  "<b>╔═════ 💰 𝑺𝒆𝒕 𝑹𝒆𝒇𝒆𝒓 𝑩𝒐𝒏𝒖𝒔 ═════╗</b>\n\n" +
  "📝 <b>প্রতি রেফারে কত টাকা বোনাস দিতে চান তা লিখুন:</b>\n" +
  "┗➤ <i>শুধুমাত্র সংখ্যাটি টাইপ করে বটের মেসেজ বক্সে পাঠান।</i>\n\n" +
  "💡 <b>যেমন:</b> ১ টাকা দিতে চাইলে <code>1</code> অথবা ২ টাকা দিতে চাইলে <code>2</code> লিখুন।\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "⚠️ <b>সতর্কতা:</b> কোনো অক্ষর বা অতিরিক্ত টেক্সট লিখবেন না।\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━";

Api.sendMessage({
  text: promptText,
  parse_mode: "html"
});

// এডমিনের পরবর্তী মেসেজটি সেভ করার জন্য কমান্ড রান করা হচ্ছে
Bot.runCommand("save_admin_ref_amount");

