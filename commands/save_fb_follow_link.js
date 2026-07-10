/*CMD
  command: save_fb_follow_link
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

// ইউজারের দেওয়া ফেসবুক লিংকটি ডাটাবেজে সেভ করা হলো
User.setProperty("fb_follow_link", message, "string");

// ফলোয়ার সংখ্যা জানতে চেয়ে মেসেজ পাঠানো
Api.sendMessage({
  text:
    "<b>╔══❖• 📘 𝑭𝒂𝒄𝒆𝒃𝒐𝒐𝒌 𝑭𝒐𝒍𝒍𝒐𝒘𝒆𝒓 •❖══╗</b>\n\n" +
    "📝 <b>ফলোয়ার সংখ্যা লিখুন:</b>\n" +
    "┗➤ <i>আপনি সর্বনিম্ন ১০০ থেকে আনলিমিটেড ফলোয়ার নিতে পারবেন।</i>\n\n" +
    "💡 <b>উদাহরণ:</b> <code>100</code>, <code>50</code> অথবা <code>1000</code>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>শুধুমাত্র সংখ্যাটি টাইপ করে পাঠান (কোনো টেক্সট লিখবেন না)।</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী ফাইনাল প্রসেসিং কমান্ড রান হবে
Bot.runCommand("process_fb_follow");

