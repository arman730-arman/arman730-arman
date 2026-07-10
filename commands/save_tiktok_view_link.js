/*CMD
  command: save_tiktok_view_link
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
User.setProperty("tiktok_view_link", message, "string");

Api.sendMessage({
  text:
    "<b>╔══❖• 👁 𝑻𝒊𝒌𝑻𝒐𝒌 𝑽𝒊𝒆𝒘 𝑺𝒆𝒓𝒗𝒊𝒄𝒆 •❖══╗</b>\n\n" +
    "📝 <b>ভিউ সংখ্যা লিখুন:</b>\n" +
    "┗➤ <i>আপনি সর্বনিম্ন ১০০ থেকে আনলিমিটেড ভিউ নিতে পারবেন।</i>\n\n" +
    "💡 <b>উদাহরণ:</b> <code>100</code>, <code>500</code> অথবা <code>1000</code>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>শুধুমাত্র সংখ্যাটি টাইপ করে পাঠান (কোনো টেক্সট লিখবেন না)।</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

Bot.runCommand("process_tiktok_view");

