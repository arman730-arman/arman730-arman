/*CMD
  command: /add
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

// আপনার অ্যাডমিন আইডি
var adminId = 7833766898; 

if (user.telegramid == adminId) {
  // ১. পুরো মেসেজ থেকে কমান্ড (/add) বাদ দিয়ে শুধু ডাটাটুকু নেওয়া
  var clean_message = message.replace("/add", "").trim();
  var paramsArr = clean_message.split(" ");
  
  var tgid = paramsArr[0]; // ইউজার আইডি
  var amount = parseFloat(paramsArr[1]); // টাকার পরিমাণ

  // ২. সঠিক তথ্য আছে কি না চেক
  if (!tgid || isNaN(amount)) {
    Bot.sendMessage("**⚠️ সঠিক ফরম্যাট:** `/add [ইউজার আইডি] [টাকার পরিমাণ]`\n\n_উদাহরণ:_ `/add 7833766898 10`", {parse_mode: "Markdown"});
    return;
  }

  // ৩. ইউজারের ব্যালেন্স রিসোর্স ধরা
  var res = Libs.ResourcesLib.anotherUserRes("balance", tgid);
  res.add(amount);

  // ✅ অ্যাডমিনকে সফলতার মেসেজ
  Bot.sendMessage(
    "**✅ টাকা অ্যাড করা হয়েছে!**\n\n" +
    "👤 **ইউজার আইডি:** `" + tgid + "`\n" +
    "💰 **পরিমাণ:** `" + amount.toFixed(2) + "` _Taka_"
  );

  // ✅ ইউজারকে নোটিফিকেশন পাঠানো
  Bot.sendMessageToChatWithId(
    tgid, 
    "**💰 অভিনন্দন!**\n\n**অ্যাডমিন আপনার অ্যাকাউন্টে** `" + amount.toFixed(2) + "` **টাকা যোগ করেছেন।**"
  );

} else {
  Bot.sendMessage("**❌ আপনি অ্যাডমিন নন।**");
}

