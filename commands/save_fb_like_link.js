/*CMD
  command: save_fb_like_link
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
User.setProperty("fb_like_link", message, "string");

Api.sendMessage({
  text:
    "<b>╔══❖• ❤️ 𝑭𝒂𝒄𝒆𝒃𝒐𝒐𝒌 𝑳𝒊𝒌𝒆 •❖══╗</b>\n\n" +
    "📝 <b>লাইক সংখ্যা লিখুন:</b>\n" +
    "┗➤ <i>আপনি সর্বনিম্ন ১০০ থেকে আনলিমিটেড লাইক নিতে পারবেন।</i>\n\n" +
    "💡 <b>উদাহরণ:</b> <code>100</code>, <code>200</code> অথবা <code>500</code>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>শুধুমাত্র সংখ্যাটি টাইপ করে পাঠান (কোনো টেক্সট লিখবেন না)।</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

Bot.runCommand("process_fb_like");

