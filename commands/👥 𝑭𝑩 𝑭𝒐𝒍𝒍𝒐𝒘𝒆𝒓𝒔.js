/*CMD
  command: 👥 𝑭𝑩 𝑭𝒐𝒍𝒍𝒐𝒘𝒆𝒓𝒔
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

// ================= FB FOLLOW START =================
Api.sendMessage({
  text:
    "<b>╔══❖• 📘 𝑭𝒂𝒄𝒆𝒃𝒐𝒐𝒌 𝑭𝒐𝒍𝒍𝒐𝒘𝒆𝒓 •❖══╗</b>\n\n" +
    "💰 <b>১০ টাকা = ১০টি ফলোয়ার</b>\n" +
    "💎 <b>📘 𝑭𝒂𝒄𝒆𝒃𝒐𝒐𝒌 𝑭𝒐𝒍𝒍𝒐𝒘 𝑵𝒐𝒏 𝑫𝒓𝒐𝒑 (Premium)</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১-২৪ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>ফেসবুক ফলোয়ার নিতে আপনার ফেসবুক আইডি বা পেজের পাবলিক 🔗 লিংকটি নিচে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_fb_follow_link");

