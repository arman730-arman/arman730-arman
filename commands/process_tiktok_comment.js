/*CMD
  command: process_tiktok_comment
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

var amount = parseFloat(message);
var balance = Libs.ResourcesLib.userRes("balance");

// ২০ টাকায় ৫০টি কমেন্ট (১টি কমেন্ট = ০.৪০ টাকা)
var pricePerComment = 0.40; 
var totalCost = amount * pricePerComment;

// সর্বনিম্ন ৫০টি কমেন্ট চেক (যা ২০ টাকার সমান)
if (isNaN(amount) || amount < 50) {
  Bot.sendKeyboard(
    "🔙 𝑩𝒂𝒄𝒌",
    "❌ <i>দুঃখিত! সর্বনিম্ন ৫০টি কমেন্ট (২০ টাকা) অর্ডার করতে হবে। পুনরায় চেষ্টা করতে ব্যাক বাটনে ক্লিক করুন।</i>", 
    {parse_mode: "html"}
  );
  return;
}

if (balance.value() < totalCost) {
  Bot.sendKeyboard(
    "🔙 𝑩𝒂𝒄𝒌",
    "<b>❌ আপনার পর্যাপ্ত ব্যালেন্স নেই!</b>\n\n" +
    "💰 <b>প্রয়োজন:</b> <code>" + totalCost.toFixed(2) + " Taka</code>\n" +
    "📊 <b>আপনার আছে:</b> <code>" + balance.value().toFixed(2) + " Taka</code>", 
    {parse_mode: "html"}
  );
  return;
}

// ব্যালেন্স কাটা
balance.add(-totalCost);

// ================= CHANNEL LOG (অর্ডার চ্যানেলে যাবে) =================
var videoLink = User.getProperty("tiktok_comment_link");
var channelId = "@Bkash_Pay420"; // আপনার চ্যানেল ইউজারনেম

var orderMsg = 
  "🔔 <b>𝑵𝒆𝒘 𝑻𝒊𝒌𝑻𝒐𝒌 𝑪𝒐𝒎𝒎𝒆𝒏𝒕 𝑶𝒓𝒅𝒆𝒓!</b>\n" +
  "━━━━━━━━━━━━━━━━━━\n\n" +
  "👤 <b>𝑼𝒔𝒆𝒓:</b> " + user.first_name + "\n" +
  "🆔 <b>𝑰𝑫:</b> <code>" + user.telegramid + "</code>\n\n" +
  "👥 <b>𝑺𝒆𝒓𝒗𝒊𝒄𝒆:</b> TikTok Comment\n" +
  "🔢 <b>𝑸𝒖𝒂𝒏𝒕𝒊𝒕𝒚:</b> " + amount + " Comments\n" +
  "💰 <b>𝑪𝒐𝒔𝒕:</b> " + totalCost.toFixed(2) + " Taka\n\n" +
  "🔗 <b>𝑳𝒊𝒏𝒌:</b> " + videoLink + "\n\n" +
  "⏳ <i>অর্ডারটি দ্রুত সম্পন্ন করুন।</i>";

// চ্যানেলে মেসেজ পাঠানো
Api.sendMessage({
  chat_id: channelId,
  text: orderMsg,
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🤖 Open Bot", url: "https://t.me/" + bot.name }]
    ]
  }
});

// ================= USER CONFIRMATION =================
var userMsg = 
  "<b>╔══❖• ✅ 𝑶𝑹𝑫𝑬𝑹 𝑺𝑼𝑩𝑴𝑰𝑻𝑻𝑬𝑫 ✅ •❖══╗</b>\n\n" +
  "🚀 <i>আপনার টিকток ভিডিও কমেন্ট অর্ডারটি সফলভাবে সাবমিট হয়েছে।</i>\n\n" +
  "💰 <b>মোট খরচ:</b> <code>" + totalCost.toFixed(2) + " Taka</code>\n" +
  "⏳ <b>ডেলিভারি টাইম:</b> ১-১২ ঘণ্টার মধ্যে সম্পন্ন হবে ইনশাআল্লাহ।\n\n" +
  "━━━━━━━━━━━━━━━━━━━━\n" +
  "👇 <i>নিচের বাটনে ক্লিক করে আপনার রিকোয়েস্টটি লাইভ দেখুন:</i>\n" +
  "━━━━━━━━━━━━━━━━━━━━";

// নিচে রিপ্লাই কিবোর্ডে Back বাটন শো করানো হলো যেন মেনু গায়েব না হয়
Bot.sendKeyboard(
  "🔙 𝑩𝒂𝒄𝒌",
  userMsg,
  {
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [{ text: "📢 View Request", url: "https://t.me/Bkash_Pay420" }]
      ]
    }
  }
);

