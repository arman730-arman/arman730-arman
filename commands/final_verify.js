/*CMD
  command: final_verify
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

// ================= FINAL VERIFY START =================
if(!request.photo || !request.photo[0]){
  Bot.sendMessage("❌ <b>দুঃখিত!</b> আপনি কোনো ছবি পাঠাননি। দয়া করে পেমেন্টের সাকসেসফুল স্ক্রিনশটটি পাঠান।");
  return;
}

var photoId = request.photo[0].file_id;
var channel_id = "@Bkash_Pay420"; // আপনার চ্যানেল ইউজারনেম এখানে দিন

// আগের কমান্ড থেকে সেভ করা টাকার পরিমাণ (buy_price) নেওয়া হচ্ছে
var price = User.getProperty("buy_price");

if (!price) {
  Bot.sendMessage("❌ <b>এরর:</b> আপনার ডিপোজিট অ্যামাউন্ট পাওয়া যায়নি। আবার শুরু করুন।");
  return;
}

var currentTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka', hour12: true });
var username = user.username ? "@" + user.username : "নেই";

var channelCaption = 
  "🔔 <b>𝑵𝑬𝑾 𝑫𝑬𝑷𝑶𝑺𝑰𝑻 𝑹𝑬𝑸𝑼𝑬𝑺𝑻</b>\n" +
  "━━━━━━━━━━━━━━━━━━━━━\n\n" +
  "👤 <b>𝑵𝒂𝒎𝒆:</b> " + user.first_name + "\n" +
  "📧 <b>𝑼𝒔𝒆𝒓𝒏𝒂𝒎𝒆:</b> " + username + "\n" +
  "🔗 <b>𝑼𝒔𝒆𝒓 𝑰𝑫:</b> <code>" + user.telegramid + "</code>\n" +
  "💸 <b>𝑫𝒆𝒑𝒐𝒔𝒊𝒕 𝑨𝒎𝒐𝒖𝒏𝒕:</b> <code>" + price + " Taka</code>\n" +
  "⏰ <b>𝑻𝒊𝒎𝒆:</b> " + currentTime + "\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━\n" +
  "⚠️ <b>প্রমাণস্বরূপ ওপরের ছবিটি দেখুন।</b>";

// ✅ সরাসরি চ্যানেলে ফটো এবং বাটন পাঠানো
Api.sendPhoto({
  chat_id: channel_id,
  photo: photoId,
  caption: channelCaption,
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [
        { text: "✅ Approve", callback_data: "/approve_dep " + user.telegramid + " " + price },
        { text: "❌ Reject", callback_data: "/reject_dep " + user.telegramid }
      ]
    ]
  }
});

// ইউজারকে রিপ্লাই
Bot.sendMessage("✅ **আপনার স্ক্রিনশট সফলভাবে পাঠানো হয়েছে!**\nঅ্যাডমিন চ্যানেলে ভেরিফাই করে দ্রুত আপনার ব্যালেন্সে টাকা যোগ করে দিবে। ইনশাআল্লাহ।");

