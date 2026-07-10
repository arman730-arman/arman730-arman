/*CMD
  command: 🎬 𝑭𝑩 𝑹𝒆𝒆𝒍𝒔 𝑽𝒊𝒆𝒘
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

// ================= FB REELS VIEW START =================
Api.sendMessage({
  text:
    "<b>╔══❖• 🎬 𝑭𝑩 𝑹𝒆𝒆𝒍𝒔 𝑽𝒊𝒆𝒘 •❖══╗</b>\n\n" +
    "💰 <b>৫ টাকা = ৫০টি রিয়্যাল ভিউ</b>\n" +
    "💎 <b>আপনার ফেসবুক রিলস ভিডিওর ভিউ ও রিচ দ্রুত বুস্ট করুন</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১-৬ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>ভিউ নিতে আপনার ফেসবুক রিলস ভিডিওর পাবলিক 🔗 লিংকটি নিচে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_fb_reels_view_link");

