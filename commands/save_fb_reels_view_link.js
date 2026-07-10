/*CMD
  command: save_fb_reels_view_link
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
User.setProperty("fb_reels_view_link", message, "string");

Api.sendMessage({
  text:
    "<b>╔══❖• 🎬 𝑭𝑩 𝑹𝒆𝒆𝒍𝒔 𝑽𝒊𝒆𝒘 •❖══╗</b>\n\n" +
    "📝 <b>ভিউ সংখ্যা লিখুন:</b>\n" +
    "┗➤ <i>আপনি সর্বনিম্ন ৫০ থেকে আনলিমিটেড ভিউ নিতে পারবেন।</i>\n\n" +
    "💡 <b>উদাহরণ:</b> <code>50</code>, <code>100</code> অথবা <code>500</code>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>শুধুমাত্র সংখ্যাটি টাইপ করে পাঠান (কোনো টেক্সট লিখবেন না)।</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

Bot.runCommand("process_fb_reels_view");

