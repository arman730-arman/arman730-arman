/*CMD
  command: ✨ 𝑻𝑮 𝑹𝒆𝒂𝒄𝒕𝒊𝒐𝒏💙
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

// ================= TG REACTION START =================
Api.sendMessage({
  text:
    "<b>╔══❖• ✨ 𝑻𝒆𝒍𝒆𝒈𝒓𝒂𝒎 𝑹𝒆𝒂𝒄𝒕𝒊𝒐𝒏 •❖══╗</b>\n\n" +
    "💰 <b>১ টাকা = ১৫টি প্রিমিয়াম রিয়্যাকশন</b>\n" +
    "💎 <b>আপনার পোস্টে রিয়্যাল ইউজার লাইক/রিয়্যাক্ট নিন</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ইনস্ট্যান্ট (১-৩০ মিনিট) সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>রিয়্যাকশন নিতে আপনার টেলিগ্রাম পোস্টের পাবলিক 🔗 লিংকটি নিচে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_tg_react_link");

