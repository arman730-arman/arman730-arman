/*CMD
  command: ⚙️ 𝑨𝑫𝑴𝑰𝑿 𝑷𝑨𝑵𝑬𝑳 ⚙️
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

// নিরাপত্তা নিশ্চিত করতে আরেকবার এডমিন আইডি চেক করে নেওয়া হচ্ছে
if (user.telegramid != 7833766898) { 
  Bot.sendMessage("❌ 𝑨𝒄𝒄𝒆𝒔𝒔 𝑫𝒆𝒏𝒊𝒆𝒅! আপনি এই বটের এডমিন নন।");
  return;
}

// ================= DYNAMIC STATS (অপশনাল: ডাটাবেজ থেকে লাইভ তথ্য দেখানোর জন্য) =================
var totalUsers = Bot.getProperty("all_users_count", "0");
var totalOrders = Bot.getProperty("total_orders_count", "0");
var totalDeposits = Bot.getProperty("total_deposits_count", "0");

// ================= PREMIUM ADMIN UI TEXT =================
var adminText = 
  "<b>╔═══════ ⚙️ 𝑨𝑫𝑴𝑰𝑵 𝑷𝑨𝑵𝑬𝑳 ⚙️ ═══════╗</b>\n\n" +
  "👋 <b>স্বাগতম প্রধান এডমিন, " + user.first_name + "!</b>\n" +
  "🚀 <i>এখান থেকে আপনি বটের সম্পূর্ণ সিস্টেম নিয়ন্ত্রণ করতে পারবেন।</i>\n\n" +
  "📊 <b>𝑳𝒊𝒗𝒆 𝑩𝒐𝒕 𝑺𝒕𝒂𝒕𝒊𝒔𝒕𝒊𝒄𝒔:</b>\n" +
  "👥 <b>মোট ইউজার:</b> <code>" + totalUsers + " জন</code>\n" +
  "📦 <b>মোট অর্ডার:</b> <code>" + totalOrders + " টি</code>\n" +
  "💳 <b>মোট ডিপোজিট:</b> <code>" + totalDeposits + " টি</code>\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "🛠️ <b>নিচের প্রিমিয়াম ইনলাইন বাটনগুলো ব্যবহার করে সেটিংস কনফিগার করুন:</b>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
  "👑 <b>𝑺𝒚𝒔𝒕𝒆𝒎: 𝑷𝒓𝒆𝒎𝒊𝒖𝒎 𝑩𝑱𝑺 𝑬𝒅𝒊𝒕𝒊𝒐𝒏</b>\n" +
  "<b>╚═══════════════════════════╝</b>";

// ================= PREMIUM GRID INLINE KEYBOARD =================
var inlineKeyboard = [
  // প্রথম সারি: রেট এবং প্রাইস সেটিংস
  [
    { text: "💰 Set Ref TK", callback_data: "admin_set_ref" },
    { text: "✈️ Set TG_M TK", callback_data: "admin_set_tg" }
  ],
  // দ্বিতীয় সারি: সোশ্যাল মিডিয়া সেটিংস
  [
    { text: "🎵 Set TikTok Like", callback_data: "admin_set_tiktok" },
    { text: "🎁 Set Daily Bonus", callback_data: "admin_set_bonus" }
  ],
  // তৃতীয় সারি: উইথড্র ও নোটিফিকেশন সেটিংস
  [
    { text: "💳 Set Min Withdraw", callback_data: "admin_set_withdraw" },
    { text: "📢 Broadcast Message", callback_data: "admin_broadcast" }
  ],
  // চতুর্থ সারি: বটের মেম্বার ও ডাটাবেজ লিস্ট
  [
    { text: "👥 All Members", callback_data: "admin_all_members" },
    { text: "📦 All Orders", callback_data: "admin_all_orders" }
  ],
  // পঞ্চম সারি: ডিপোজিট এবং ক্লোজ বাটন
  [
    { text: "💵 All Deposits", callback_data: "admin_all_deposits" }
  ],
  [
    { text: "❌ Close Admin Dashboard", callback_data: "admin_close" }
  ]
];

Api.sendMessage({
  text: adminText,
  parse_mode: "html",
  reply_markup: { inline_keyboard: inlineKeyboard }
});

