/*CMD
  command: ask_payment_method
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

var amount = parseInt(message);

// ১. সর্বনিম্ন ডিপোজিট চেক (১০ টাকা)
if (isNaN(amount) || amount < 10) {
  Bot.sendMessage("❌ <b>ভুল ইনপুট!</b> সর্বনিম্ন ১০ টাকা ডিপোজিট করতে হবে। আবার চেষ্টা করুন।", {parse_mode: "html"});
  return;
}

// ২. ডাটা সেভ করা
User.setProperty("buy_price", amount, "integer");

var msg = 
  "✅ <b>ডিপোজিট ডিটেইলস:</b>\n" +
  "━━━━━━━━━━━━━━━━━━\n" +
  "💵 <b>ডিপোজিট পরিমাণ:</b> <code>" + amount + " Taka</code>\n\n" +
  "👇 <b>নিচের বাটন থেকে পেমেন্ট মেথড সিলেক্ট করুন:</b>";

var buttons = [
  [
    { text: "📱 Bkash", callback_data: "/pay_now Bkash" },
    { text: "📱 Nagad", callback_data: "/pay_now Nagad" }
  ],
  [{ text: "🔙 ফিরে যান", callback_data: "🚀𝑫𝒊𝒑𝒐𝒔𝒊𝒕 𝑵𝒐𝒘🚀" }]
];

Api.sendMessage({
  text: msg,
  parse_mode: "html",
  reply_markup: { inline_keyboard: buttons }
});

