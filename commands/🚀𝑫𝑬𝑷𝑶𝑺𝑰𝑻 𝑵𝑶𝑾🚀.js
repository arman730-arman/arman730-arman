/*CMD
  command: 🚀𝑫𝑬𝑷𝑶𝑺𝑰𝑻 𝑵𝑶𝑾🚀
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

// ================= DEPOSIT UI (MONEY SYSTEM) =================
Api.sendMessage({
  text:
    "<b>╔══════❖• 💳 •❖══════╗</b>\n" +
    "<b>      𝑨𝑫𝑫 𝑴𝑶𝑵𝑬𝒀 (𝑫𝑬𝑼𝑶𝑺𝑰𝑻)      </b>\n" +
    "<b>╚══════❖• 💳 •❖══════╝</b>\n\n" +
    "📝 <b>আপনি কত টাকা ডিপোজিট করতে চান?</b>\n" +
    "━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <b>সর্বনিম্ন ১০ টাকা ডিপোজিট করতে পারবেন।</b>\n\n" +
    "<i>(কত টাকা ডিপোজিট করবেন শুধু সংখ্যাটি লিখুন, যেমন: 50)</i>",
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🎬 কিভাবে ডিপোজিট করবেন? (ভিডিও)", url: "https://t.me/reffarlinkshere1/25686" }]
    ]
  }
});

// ইউজারের ইনপুট নেওয়ার জন্য পরবর্তী কমান্ড
Bot.runCommand("ask_payment_method");

