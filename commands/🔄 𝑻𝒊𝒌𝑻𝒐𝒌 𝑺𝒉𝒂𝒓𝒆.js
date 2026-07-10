/*CMD
  command: 🔄 𝑻𝒊𝒌𝑻𝒐𝒌 𝑺𝒉𝒂𝒓𝒆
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

// ================= TIKTOK SHARE START =================
Api.sendMessage({
  text:
    "<b>╔══❖• 🔄 𝑻𝒊𝒌𝑻𝒐𝒌 𝑺𝒉𝒂𝒓𝒆 𝑺𝒆𝒓𝒗𝒊𝒄𝒆 •❖══╗</b>\n\n" +
    "💰 <b>২০ টাকা = ৪০টি রিয়্যাল শেয়ার</b>\n" +
    "💎 <b>আপনার টিকটক ভিডিও দ্রুত ভাইরাল করতে শেয়ার বুস্ট করুন</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১-১২ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>শেয়ার নিতে আপনার টিকটক ভিডিওর পাবলিক 🔗 লিংকটি নিচে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_tiktok_share_link");

