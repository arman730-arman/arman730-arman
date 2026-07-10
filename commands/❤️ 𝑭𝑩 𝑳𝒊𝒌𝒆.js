/*CMD
  command: ❤️ 𝑭𝑩 𝑳𝒊𝒌𝒆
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

// ================= FB LIKE START =================
Api.sendMessage({
  text:
    "<b>╔══❖• ❤️ 𝑭𝒂𝒄𝒆𝒃𝒐𝒐𝒌 𝑳𝒊𝒌𝒆 •❖══╗</b>\n\n" +
    "💰 <b>১ টাকা = ৫টি রিয়্যাল লাইক</b>\n" +
    "💎 <b>আপনার ফেসবুক পোস্ট বা ফটোতে লাইক বুস্ট করুন</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১-১২ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>লাইক নিতে আপনার ফেসবুক পোস্ট বা ফটোর পাবলিক 🔗 লিংকটি নিচে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_fb_like_link");

