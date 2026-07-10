/*CMD
  command: save_tg_member_link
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

// ইউজারের পাঠানো লিংকটি ডাটাবেজে সেভ করা হচ্ছে
User.setProperty("tg_member_link", message, "string");

// এডমিন প্যানেল থেকে ডাইনামিক মেম্বার রেট নেওয়ার ব্যবস্থা (ডিফল্ট ভ্যালু)
var adminPrice5 = parseFloat(Bot.getProperty("tg_member_price_5", "250"));   

// ================= PREMIUM MEMBER COUNT INPUT UI =================
var premiumText = 
  "<b>╔═════ 👥 𝑻𝑮 𝑴𝒆𝒎𝒃𝒆𝒓 𝑺𝒆𝒓𝒗𝒊𝒄𝒆 ═════╗</b>\n\n" +
  "📝 <b>মেম্বার সংখ্যাটি লিখুন:</b>\n" +
  "┗➤ <i>আপনি সর্বনিম্ন <b>" + adminPrice5 + "</b> থেকে আনলিমিটেড মেম্বার নিতে পারবেন।</i>\n\n" +
  "💡 <b>সঠিক নিয়ম (উদাহরণ):</b>\n" +
  "┗➤ শুধুমাত্র <code>" + adminPrice5 + "</code> অথবা <code>500</code> অথবা <code>1000</code> লিখুন।\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "⚠️ <b>সতর্কতা:</b>\n" +
  "👉 <i>মেসেজ বক্সে শুধুমাত্র সংখ্যাটি টাইপ করে পাঠাবেন, কোনো টেক্সট বা অক্ষর লিখবেন না।</i>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
  "👑 <b>𝑷𝒐𝒘𝒆𝒓𝒆𝒅 𝑩𝒚 @devoloper54</b>\n\n" +
  "<b>╚═════ 💎 𝑷𝑹𝑬𝑴𝑰𝑼𝑴 𝑺𝒀𝑺𝑻𝑬𝑴 ═════╝</b>";

Api.sendMessage({
  text: premiumText,
  parse_mode: "html",
  // force_reply রিমুভ করা হয়েছে যাতে কিবোর্ড বাটনগুলো হারিয়ে না যায়
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔢 𝑬𝒏𝒕𝒆𝒓 𝑴𝒆𝒎𝒃𝒆𝒓 𝑸𝒖𝒂𝒏𝒕𝒊𝒕𝒚", callback_data: "fix_input_count" }]
    ]
  }
});

// পরবর্তী প্রসেসিং কমান্ড রান হবে
Bot.runCommand("process_tg_member");

