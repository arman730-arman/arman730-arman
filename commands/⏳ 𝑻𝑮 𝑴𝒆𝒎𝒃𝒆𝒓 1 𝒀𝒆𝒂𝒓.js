/*CMD
  command: ⏳ 𝑻𝑮 𝑴𝒆𝒎𝒃𝒆𝒓 1 𝒀𝒆𝒂𝒓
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

// ================= TG MEMBER 1 YEAR START =================
Api.sendMessage({
  text:
    "<b>╔══❖• 👥 𝑻𝒆𝒍𝒆𝒈𝒓𝒂𝒎 𝑴𝒆𝒎𝒃𝒆𝒓𝒔 1 𝒀𝒆𝒂𝒓 •❖══╗</b>\n\n" +
    "💰 <b>২০ টাকা = ১০০ মেম্বার</b>\n" +
    "💎 <b>২০০ টাকা = ১,০০০ মেম্বার (1 Year Guaranty)</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১০-১৫ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>মেম্বার নিতে আপনার টেলিগ্রাম চ্যানেল বা গ্রুপের লিংকটি নিচে মেসেজ বক্সে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড
Bot.runCommand("save_tg_member_link_1y");

