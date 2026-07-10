/*CMD
  command: ❤️ 𝑻𝒊𝒌𝑻𝒐𝒌 𝑳𝒊𝒌𝒆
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

// ================= TIKTOK LIKE START =================
Api.sendMessage({
  text:
    "<b>╔══❖• ❤️ 𝑻𝒊𝒌𝑻𝒐𝒌 𝑳𝒊𝒌𝒆 𝑺𝒆𝒓𝒗𝒊𝒄𝒆 •❖══╗</b>\n\n" +
    "💰 <b>৫ টাকা = ২৫টি রিয়্যাল লাইক</b>\n" +
    "💎 <b>আপনার টিকটক ভিডিওতে ১০০% সেফ লাইক বুস্ট করুন</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১-১২ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>লাইক নিতে আপনার টিকটক ভিডিওর পাবলিক 🔗 লিংকটি নিচে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_tiktok_like_link");

