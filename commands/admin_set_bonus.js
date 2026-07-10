/*CMD
  command: admin_set_bonus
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

if (user.telegramid != 7833766898) { 
  Bot.sendMessage("❌ 𝑨𝒄𝒄𝒆𝒔𝒔 𝑫𝒆𝒏𝒊𝒆𝒅!");
  return;
}

Api.sendMessage({
  text: "<b>╔═════ 🎁 𝑺𝒆𝒕 𝑫𝒂𝒊𝒍𝒚 𝑩𝒐𝒏𝒖𝒔 ═════╗</b>\n\n" +
        "📝 <b>প্রতিদিন কত টাকা ডেইলি বোনাস দিতে চান তা লিখুন:</b>\n" +
        "┗➤ <i>শুধুমাত্র সংখ্যাটি টাইপ করে বটের মেসেজ বক্সে পাঠান।</i>\n\n" +
        "💡 <b>যেমন:</b> ১ টাকা দিতে চাইলে <code>1</code> অথবা ০.৫০ টাকা দিতে চাইলে <code>0.50</code> লিখুন।\n\n" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html"
});

Bot.runCommand("save_admin_daily_bonus");

