/*CMD
  command: 👁 𝑻𝒊𝒌𝑻𝒐𝒌 𝑽𝒊𝒆𝒘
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

// ================= TIKTOK VIEW START =================
Api.sendMessage({
  text:
    "<b>╔══❖• 👁 𝑻𝒊𝒌𝑻𝒐𝒌 𝑽𝒊𝒆𝒘 𝑺𝒆𝒓𝒗𝒊𝒄𝒆 •❖══╗</b>\n\n" +
    "💰 <b>১০ টাকা = ১০০টি রিয়্যাল ভিউ</b>\n" +
    "💎 <b>আপনার টিকটক ভিডিওর রিচ ও ভিউ দ্রুত বুস্ট করুন</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১-৬ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>ভিউ নিতে আপনার টিকটক ভিডিওর পাবলিক 🔗 লিংকটি নিচে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_tiktok_view_link");

