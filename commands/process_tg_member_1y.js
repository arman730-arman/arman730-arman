/*CMD
  command: process_tg_member_1y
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

// ১০ টাকায় ৫০ মেম্বার (১টি মেম্বার = ০.২০ টাকা)
var pricePerMember = 0.40; 
var totalCost = amount * pricePerMember;

// সর্বনিম্ন ৫০ মেম্বার চেক
if (isNaN(amount) || amount < 100) {
  // এখানে শুধু মেসেজ না পাঠিয়ে নিচে একটি Back বাটনও শো করানো হলো
  Bot.sendKeyboard(
    "🔙 𝑩𝒂𝒄𝒌",
    "❌ <i>দুঃখিত! সর্বনিম্ন ১০০টি মেম্বার অর্ডার করতে হবে। পুনরায় চেষ্টা করতে ব্যাক বাটনে ক্লিক করুন।</i>", 
    {parse_mode: "html"}
  );
  return;
}

if (balance.value() < totalCost) {
  // ব্যালেন্স না থাকলে মেসেজের সাথে নিচে Back বাটন দিয়ে দেওয়া হলো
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
var channelLink = User.getProperty("tg_member_link_1y");
var channelId = "@Bkash_Pay420"; // আপনার চ্যানেল ইউজারনেম

var orderMsg = 
  "🔔 <b>𝑵𝒆𝒘 𝑴𝒆𝒎𝒃𝒆𝒓 𝑶𝒓𝒅𝒆𝒓! (1 Year)</b>\n" +
  "━━━━━━━━━━━━━━━━━━\n\n" +
  "👤 <b>𝑼𝒔𝒆𝒓:</b> " + user.first_name + "\n" +
  "🆔 <b>𝑰𝑫:</b> <code>" + user.telegramid + "</code>\n\n" +
  "👥 <b>𝑺𝒆𝒓𝒗𝒊𝒄𝒆:</b> TG Member (1 Year)\n" +
  "🔢 <b>𝑸𝒖𝒂𝒏𝒕𝒊𝒕𝒚:</b> " + amount + " User\n" +
  "💰 <b>𝑪𝒐𝒔𝒕:</b> " + totalCost.toFixed(2) + " Taka\n\n" +
  "🔗 <b>𝑳𝒊𝒏𝒌:</b> " + channelLink + "\n\n" +
  "⏳ <i>অর্ডারটি দ্রুত সম্পন্ন করুন।</i>";

// চ্যানেলে মেসেজ এবং ওপেন বট বাটন পাঠানো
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
  "🚀 <i>আপনার ১ বছরের গ্যারান্টি মেম্বার অর্ডারটি সফলভাবে সাবমিট হয়েছে।</i>\n\n" +
  "💰 <b>মোট খরচ:</b> <code>" + totalCost.toFixed(2) + " Taka</code>\n" +
  "⏳ <b>ডেলিভারি টাইম:</b> ১০-১৫ ঘণ্টার মধ্যে সম্পন্ন হবে ইনশাআল্লাহ।\n\n" +
  "━━━━━━━━━━━━━━━━━━━━\n" +
  "👇 <i>নিচের বাটনে ক্লিক করে আপনার রিকোয়েস্টটি লাইভ দেখুন:</i>\n" +
  "━━━━━━━━━━━━━━━━━━━━";

// অর্ডার সফল হওয়ার পর টেক্সট মেসেজ ও নিচের রিপ্লাই কিবোর্ডে Back বাটন সেট করা হলো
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

