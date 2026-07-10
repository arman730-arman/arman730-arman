/*CMD
  command: 💬 𝑻𝒊𝒌𝑻𝒐𝒌 𝑪𝒐𝒎𝒎𝒆𝒏𝒕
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

// ================= TIKTOK COMMENT START =================
Api.sendMessage({
  text:
    "<b>╔══❖• 💬 𝑻𝒊𝒌𝑻𝒐𝒌 𝑪𝒐𝒎𝒎𝒆𝒏𝒕 𝑺𝒆𝒓𝒗𝒊𝒄𝒆 •❖══╗</b>\n\n" +
    "💰 <b>২০ টাকা = ৫০টি রিয়্যাল কমেন্ট</b>\n" +
    "💎 <b>আপনার টিকটক ভিডিওতে কাস্টম/রিয়্যাল কমেন্ট বুস্ট করুন</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১-১২ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>কমেন্ট নিতে আপনার টিকটক ভিডিওর পাবলিক 🔗 লিংকটি নিচে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_tiktok_comment_link");

