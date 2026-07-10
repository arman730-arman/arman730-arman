/*CMD
  command: process_fb_follow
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

// ৫ টাকায় ১০টি ফলোয়ার (১টি ফলোয়ার = ০.৫০ টাকা)
var pricePerFollower = 0.60; 
var totalCost = amount * pricePerFollower;

// সর্বনিম্ন ১০টি ফলোয়ার চেক (যা ৫ টাকার সমান)
if (isNaN(amount) || amount < 20) {
  Bot.sendKeyboard(
    "🔙 𝑩𝒂𝒄𝒌",
    "❌ <i>দুঃখিত! সর্বনিম্ন ১০টি ফলোয়ার (৫ টাকা) অর্ডার করতে হবে। পুনরায় চেষ্টা করতে ব্যাক বাটনে ক্লিক করুন।</i>", 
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
var profileLink = User.getProperty("fb_follow_link");
var channelId = "@Bkash_Pay420"; // আপনার চ্যানেল ইউজারনেম

var orderMsg = 
  "🔔 <b>𝑵𝒆𝒘 𝑭𝒂𝒄𝒆𝒃𝒐𝒐𝒌 𝑭𝒐𝒍𝒍𝒐𝒘𝒆𝒓 𝑶𝒓𝒅𝒆𝒓!</b>\n" +
  "━━━━━━━━━━━━━━━━━━\n\n" +
  "👤 <b>𝑼𝒔𝒆𝒓:</b> " + user.first_name + "\n" +
  "🆔 <b>𝑰𝑫:</b> <code>" + user.telegramid + "</code>\n\n" +
  "👥 <b>𝑺𝒆𝒓𝒗𝒊𝒄𝒆:</b> FB Follower (Non Drop)\n" +
  "🔢 <b>𝑸𝒖𝒂𝒏𝒕𝒊𝒕𝒚:</b> " + amount + " Followers\n" +
  "💰 <b>𝑪𝒐𝒔𝒕:</b> " + totalCost.toFixed(2) + " Taka\n\n" +
  "🔗 <b>𝑳𝒊𝒏𝒌:</b> " + profileLink + "\n\n" +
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
  "🚀 <i>আপনার ফেসবুক ফলোয়ার অর্ডারটি সফলভাবে সাবমিট হয়েছে।</i>\n\n" +
  "💰 <b>মোট খরচ:</b> <code>" + totalCost.toFixed(2) + " Taka</code>\n" +
  "⏳ <b>ডেলিভারি টাইম:</b> ১-২৪ ঘণ্টার মধ্যে সম্পন্ন হবে ইনশাআল্লাহ।\n\n" +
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

