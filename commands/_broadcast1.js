/*CMD
  command: /broadcast1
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

var admin = 7833766898;

if (user.telegramid != admin) {
  Bot.sendMessage("❌ Permission Denied!");
  return;
}

var users = Bot.getProperty("allUsers", []); 

if (users.length == 0) {
  Bot.sendMessage("❌ No users found!");
  return;
}

// ছবি বা টেক্সট কোনোটিই না থাকলে এরর দিবে
if (!request.photo && !message) {
  Bot.sendMessage("⚠️ দয়া করে একটি ছবি (Caption সহ) অথবা শুধু Text দিন বস।");
  return;
}

var sent = 0;

// ছবির আইডি চেক করা (সবচেয়ে হাই কোয়ালিটি ফাইলটি নেওয়া হবে)
var photoId = (request.photo && request.photo.length > 0) ? request.photo[request.photo.length - 1].file_id : null;

// ক্যাপশন নির্ধারণ করা
var broadcastText = request.caption ? request.caption : message;

// ================= 💎 AUTOMATIC PREMIUM TEMPLATE =================
// আপনি নরমাল লিখলেও ইউজারদের কাছে এই রাজকীয় ডিজাইনে মেসেজ যাবে বস
var premiumTemplate = "<b>╔════════════════════════════╗\n" +
                      "   📢   𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳  𝑨𝑵𝑵𝑶𝑼𝑵𝑪𝑬𝑴𝑬𝑵𝑻   👑\n" +
                      "╚════════════════════════════╝</b>\n\n" +
                      broadcastText + "\n\n" +
                      "━━━━━━━ ✨ 𝑰𝒏𝒗𝒊𝒕𝒆𝒓𝒔 𝑬𝒍𝒊𝒕𝒆 𝑯𝒖𝒃 ✨ ━━━━━━━";

for (var i = 0; i < users.length; i++) {
  try {
    if (photoId) {
      // ছবি এবং প্রিমিয়াম ক্যাপশন একসাথে পাঠানো
      Api.sendPhoto({
        chat_id: parseInt(users[i]),
        photo: photoId,
        caption: premiumTemplate,
        parse_mode: "html"
      });
    } else {
      // যদি ছবি না থাকে তবে শুধু প্রিমিয়াম টেক্সট পাঠানো
      Api.sendMessage({
        chat_id: parseInt(users[i]),
        text: premiumTemplate,
        parse_mode: "html"
      });
    }
    sent++;
  } catch (e) {
    // যারা বট ব্লক করেছে বা চ্যাট ডিলিট করেছে তাদের কারণে লুপ ক্র্যাশ করবে না
  }
}

// ================= 🏆 ADMIN REPORT PANEL =================
var reportMsg = "<b>╔════════════════════════════╗\n" +
                "   ✅   𝑩𝑹𝑶𝑨𝑫𝑪𝑨𝑺𝑻  𝑪𝑶𝑴𝑷𝑳𝑬𝑻𝑬𝑫   🎉\n" +
                "╚════════════════════════════╝</b>\n\n" +
                "🚀 <b>স্ট্যাটাস:</b> <code>সফলভাবে সম্পন্ন হয়েছে বস!</code>\n" +
                "👥 <b>মোট ডেলিভারি:</b> <code>" + sent + " জন ইউজারের ইনবক্সে</code>\n" +
                "📊 <b>ডাটা টাইপ:</b> <code>" + (photoId ? "📸 Photo + Text" : "📝 Only Text") + "</code>\n\n" +
                "━━━━━━━━━━━━━━━━━━━━━━\n" +
                "💡 <i>আপনার এলিট কিবোর্ডটি নিচে এখনো একটিভ আছে।</i>";

Bot.sendMessage(reportMsg, { parse_mode: "html" });

