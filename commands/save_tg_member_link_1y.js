/*CMD
  command: save_tg_member_link_1y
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
User.setProperty("tg_member_link_1y", message, "string");

Api.sendMessage({
  text:
    "<b>╔══❖• 👥 𝑻𝑮 𝑴𝒆𝒎𝒃𝒆𝒓 1 𝒀𝒆𝒂𝒓 •❖══╗</b>\n\n" +
    "📝 <b>মেম্বার সংখ্যা লিখুন:</b>\n" +
    "┗➤ <i>আপনি সর্বনিম্ন ১০০ থেকে আনলিমিটেড মেম্বার নিতে পারবেন।</i>\n\n" +
    "💡 <b>উদাহরণ:</b> <code>100</code> অথবা <code>1000</code>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>শুধুমাত্র সংখ্যাটি টাইপ করে পাঠান (কোনো টেক্সট লিখবেন না)।</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

Bot.runCommand("process_tg_member_1y");

