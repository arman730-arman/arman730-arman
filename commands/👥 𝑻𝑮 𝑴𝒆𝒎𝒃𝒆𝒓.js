/*CMD
  command: 👥 𝑻𝑮 𝑴𝒆𝒎𝒃𝒆𝒓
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

// ================= USER BALANCE CHECKING =================
// আপনার মেইন মেনু অনুযায়ী রিসোর্সের নাম "balance" তাই এখানে "balance" সেট করা হয়েছে
var userMoney = Libs.ResourcesLib.userRes("balance"); 

// এডমিন প্যানেল থেকে ডাইনামিক রেট নেওয়ার ব্যবস্থা (ডিফল্ট ভ্যালু ১০ টাকা = ৫০০, ৫ টাকা = ২৫0 মেম্বার)
var adminPrice10 = parseFloat(Bot.getProperty("tg_member_price_10", "500")); 
var adminPrice5 = parseFloat(Bot.getProperty("tg_member_price_5", "250"));   

// সর্বনিম্ন অর্ডার রেট (৫ টাকা)
var minRequiredBalance = 5.00; 

if (userMoney.value() < minRequiredBalance) {
  // ইউজার ব্যালেন্স পর্যাপ্ত না থাকলে প্রিমিয়াম অ্যালার্ট
  Api.sendMessage({
    text: "<b>❌ 𝑼𝒏𝒔𝒖𝒇𝒇𝒊𝒄𝒊𝒆𝒏𝒕 𝑩𝒂𝒍𝒂𝒏𝒄𝒆!</b>\n\n" +
          "⚠️ দুঃখিত! আপনার অ্যাকাউন্টে পর্যাপ্ত ব্যালেন্স নেই। মেম্বার অর্ডার করতে সর্বনিম্ন <b>৫.০০ টাকা</b> প্রয়োজন।\n\n" +
          "💳 আপনার বর্তমান ব্যালেন্স: <b>" + userMoney.value().toFixed(2) + " টাকা</b>",
    parse_mode: "html"
  });
} else {
  // ================= TG MEMBER START (PREMIUM UI) =================
  var txt = "<b>╔═════ ✨ 𝑻𝒆𝒍𝒆𝒈𝒓𝒂𝒎 𝑴𝒆𝒎𝒃𝒆𝒓𝒔 ✨ ═════╗</b>\n\n" +
            "💎 <b>১০ টাকা = " + adminPrice10 + " মেম্বার</b>\n" +
            "🔥 <b>৫ টাকা = " + adminPrice5 + " মেম্বার (সর্বনিম্ন)</b>\n\n" +
            "⏳ <b>𝑫𝒆𝒍𝒊𝒗𝒆𝒓𝒚 𝑻𝒊𝒎𝒆:</b> ১ থেকে ৫ ঘণ্টার মধ্যে ডেলিভারি সম্পন্ন হবে।\n" +
            "━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
            "🔗 <b>মেম্বার নিতে নিচে আপনার টেলিগ্রাম চ্যানেল বা গ্রুপের লিংকটি দিন:</b>\n" +
            "━━━━━━━━━━━━━━━━━━━━━━━━━━";

  Api.sendMessage({
    text: txt,
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [{ text: "✍️ 𝑩𝒖𝒚 𝑴𝒆𝒎𝒃𝒆𝒓 / 𝑺𝒖𝒃𝒎𝒊𝒕 𝑳𝒊𝒏𝒌", callback_data: "fix_input_link" }]
      ]
    }
  });

  // পরবর্তী কমান্ড রান হবে লিংক সেভ করার জন্য
  Bot.runCommand("save_tg_member_link");
}

