/*CMD
  command: save_tiktok_comment_link
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!message) return;
User.setProperty("tiktok_comment_link", message, "string");

Api.sendMessage({
  text:
    "<b>╔══❖• 💬 𝑻𝒊𝒌𝑻𝒐𝒌 𝑪𝒐𝒎𝒎𝒆𝒏𝒕 𝑺𝒆𝒓𝒗𝒊𝒄𝒆 •❖══╗</b>\n\n" +
    "📝 <b>কমেন্ট সংখ্যা লিখুন:</b>\n" +
    "┗➤ <i>আপনি সর্বনিম্ন ৫০ থেকে আনলিমিটেড কমেন্ট নিতে পারবেন।</i>\n\n" +
    "💡 <b>উদাহরণ:</b> <code>50</code>, <code>100</code> অথবা <code>200</code>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>শুধুমাত্র সংখ্যাটি টাইপ করে পাঠান (কোনো টেক্সট লিখবেন না)।</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

Bot.runCommand("process_tiktok_comment");

