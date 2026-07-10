/*CMD
  command: check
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

var user = options.result.status

// ✅ যদি ইউজার জয়েন করে
if (user == "member" || user == "administrator" || user == "creator") {

  User.setProperty("userStatus", user, "string")

  Bot.sendMessage(
    "🌸✨ <b>𝑽𝒆𝒓𝒊𝒇𝒊𝒄𝒂𝒕𝒊𝒐𝒏 𝑺𝒖𝒄𝒄𝒆𝒔𝒔𝒇𝒖𝒍 ✨🌸</b>\n\n" +
    "🎉 <i>অভিনন্দন!</i>\n" +
    "✅ আপনি সফলভাবে সব চ্যানেলে জয়েন করেছেন\n\n" +
    "🚀 <b>এখন আপনি বটের সকল ফিচার ব্যবহার করতে পারবেন</b>\n\n" +
    "💎 𝑾𝒆𝒍𝒄𝒐𝒎𝒆 𝑻𝒐 𝑷𝒓𝒆𝒎𝒊𝒖𝒎 𝑬𝒂𝒓𝒏 𝑩𝒐𝒕 💎",
    { parse_mode: "html" }
  )

  Bot.runCommand("/mainmenu")
}


// ❌ যদি ইউজার জয়েন না করে
if (user == "left") {

  Bot.sendMessage(
    "⚠️ <b>𝑨𝒄𝒄𝒆𝒔𝒔 𝑫𝒆𝒏𝒊𝒆𝒅 ⚠️</b>\n\n" +
    "🚫 <i>দুঃখিত বস!</i>\n" +
    "📢 বট ব্যবহার করার জন্য আগে আমাদের সকল অফিসিয়াল চ্যানেলে জয়েন করতে হবে\n\n" +
    "🔰 নিচের সব চ্যানেলে জয়েন করুন\n" +
    "✅ তারপর আবার <b>Joined</b> বাটনে ক্লিক করুন\n\n" +
    "🌸 𝑱𝒐𝒊𝒏 𝑨𝒍𝒍 𝑪𝒉𝒂𝒏𝒏𝒆𝒍𝒔 & 𝑪𝒐𝒏𝒕𝒊𝒏𝒖𝒆 🌸",
    { parse_mode: "html" }
  )

}
