/*CMD
  command: 📢 𝑶𝒇𝒇𝒊𝒄𝒊𝒂𝒍 𝑪𝒉𝒂𝒏𝒏𝒆𝒍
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

// ================= OFFICIAL CHANNEL LINK =================

Api.sendMessage({
  text:
    "<b>╔══❖ 🌸 𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳 𝑪𝑯𝑨𝑵𝑵𝑬𝑳 🌸 ❖══╗</b>\n\n" +

    "📢 <b>আমাদের অফিসিয়াল চ্যানেলে আপনাকে স্বাগতম!</b>\n\n" +

    "💎 <b>চ্যানেলে জয়েন থাকার সুবিধাসমূহ:</b>\n" +
    "┗➤ বটের সমস্ত নতুন আপডেট সবার আগে পাবেন।\n" +
    "┗➤ প্রতিদিনের পেমেন্ট প্রুফ ও কাজের লাইভ আপডেট দেখতে পাবেন।\n" +
    "┗➤ নতুন নতুন প্রিমিয়াম কোড ও অফার শেয়ার করা হয়।\n\n" +

    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>বট থেকে নিয়মিত পেমেন্ট পেতে অফিসিয়াল চ্যানেলে জয়েন থাকা বাধ্যতামূলক!</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━\n\n" +

    "<b>╚══❖ 💎 𝑺𝑶𝑪𝑰𝑨𝑳 𝑳𝑰𝑿𝑬 𝑩𝑶𝑻 💎 ❖══╝</b>",

  parse_mode: "html",

  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "📢 𝑱𝒐𝒊𝒏 𝑶𝒇𝒇𝒊𝒄𝒊𝒂𝒍 𝑪𝒉𝒂𝒏𝒏𝒆𝒍 🚀",
          url: "https://t.me/Mini_CashOut_Official_Channel" // এখানে আপনার টেলিগ্রাম চ্যানেলের লিংক দিন (যেমন: t.me/CodingHouseOfficial)
        }
      ]
    ]
  }
});

