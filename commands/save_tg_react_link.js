/*CMD
  command: save_tg_react_link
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
User.setProperty("tg_react_link", message, "string");

Api.sendMessage({
  text:
    "<b>╔══❖• ✨ 𝑻𝑮 𝑹𝒆𝒂𝒄𝒕𝒊𝒐𝒏 𝑺𝒆𝒓𝒗𝒊𝒄𝒆 •❖══╗</b>\n\n" +
    "📝 <b>রিয়্যাকশন সংখ্যা লিখুন:</b>\n" +
    "┗➤ <i>আপনি সর্বনিম্ন ১৫ থেকে আনলিমিটেড রিয়্যাকশন নিতে পারবেন।</i>\n\n" +
    "💡 <b>উদাহরণ:</b> <code>15</code>, <code>50</code> অথবা <code>100</code>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>শুধুমাত্র সংখ্যাটি টাইপ করে পাঠান (কোনো টেক্সট লিখবেন না)।</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

Bot.runCommand("process_tg_react");

