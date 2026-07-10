/*CMD
  command: /mainmenu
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

//================= REF BONUS =================
var refAmount = parseFloat(1)

//================= USER STATUS =================
var userStat = User.getProperty("userStatus")

if (!userStat || userStat == "left") {
  Bot.runCommand("/start")
  return
} else if (
  userStat == "member" ||
  userStat == "administrator" ||
  userStat == "creator"
) {

  //================= REFERRAL BONUS =================
  var referCount = User.getProperty("ReferStatus")

  if (referCount == undefined) {
    let refUser = RefLib.getAttractedBy()
    if (refUser) {
      var refbal = Libs.ResourcesLib.anotherUserRes("balance", refUser.telegramid)
      refbal.add(refAmount)

      Api.sendMessage({
        chat_id: refUser.telegramid,
        text:
          "<b>╔══❖ 🎉 𝑵𝑬𝑾 𝑹𝑬𝑭𝑬𝑹 𝑱𝑶𝑰𝑵𝑬𝑫 🎉 ❖══╗</b>\n\n" +
          "👤 <b>𝑵𝒆𝒘 𝑼𝒔𝒆𝒓:</b>\n" +
          "┗➤ <i>" + user.first_name + "</i>\n\n" +
          "💰 <b>𝑹𝒆𝒇𝒆𝒓 𝑩𝒐𝒏𝒖𝒔:</b>\n" +
          "┗➤ +3 TK Added Successfully\n\n" +
          "🚀 <i>আরো Refer করে Premium Income করুন</i>\n\n" +
          "<b>╚══❖ 💎 𝑪𝑶𝑫𝑰𝑵𝑮 𝑯𝑶𝑼𝑺𝑬 💎 ❖══╝</b>",
        parse_mode: "html"
      })

      User.setProperty("ReferStatus", "valid", "string")
    }
  }

  //================= DELETE OLD MESSAGE =================
  if (request.data) {
    Api.deleteMessage({
      message_id: request.message.message_id
    })
  }

  //================= DYNAMIC KEYBOARD WITH ADMIN PANEL =================
  // আগের বাটনগুলোর নাম হুবহু এক রাখা হয়েছে
  var keyboard = "💸 𝑴𝒀 𝑩𝑨𝑳𝑨𝑵𝑪𝑬 💸, 👫 𝑰𝑵𝑽𝑰𝑻𝑬 𝑭𝑹𝑰𝑬𝑵𝑫 $\n" +
                 "✈️ 𝑻𝑬𝑳𝑬𝑮𝑹𝑨𝑴 ✈️, 🎵 𝑻𝑰𝑲𝑻𝑶𝑲 🎵\n" +
                 "🚀𝑫𝑬𝑷𝑶𝑺𝑰𝑻 𝑵𝑶𝑾🚀, 📘 𝑭𝑨𝑪𝑬𝑩𝑶𝑶𝑲💥\n" +
                 "🎁 𝑫𝑨𝑰𝑳𝒀 𝑩𝑶𝑵𝑼𝑺 🎁";

  // শুধু আপনার (ডেভেলপার) আইডির জন্য নিচের Admin Panel বাটনটি যুক্ত হবে
  // '54' এর জায়গায় আপনার আসল Telegram User ID দিন (যেমন: user.telegramid == 12345678)
  if (user.telegramid == 7833766898) { 
    keyboard += "\n⚙️ 𝑨𝑫𝑴𝑰𝑿 𝑷𝑨𝑵𝑬𝑳 ⚙️";
  }

  //================= SHORT PREMIUM MAIN MENU TEXT =================
  var welcomeText = 
    "<b>╔══════ ✨ 𝑪𝑶𝑫𝑰𝑵𝑮 𝑯𝑶𝑼𝑺𝑬 ✨ ══════╗</b>\n\n" +
    "👋 <i>আসসালামু আলাইকুম ও স্বাগতম</i> <b>" + user.first_name + "</b> 😊\n\n" +
    "🚀 <b>এটি একটি Premium Earning & Service Bot</b>\n\n" +
    "📢 <b>সার্ভিসসমূহ:</b>\n" +
    "💎 <i>টেলিগ্রাম মেম্বার, ফেসবুক প্রমোশন ও টিকটক বুস্টিং।</i>\n" +
    "👫 <i>বন্ধুদের আমন্ত্রণ জানিয়ে আনলিমিটেড বোনাস আয় করুন।</i>\n\n" +
    "━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
    "⚡ <b>নিচের প্রিমিয়াম মেনু থেকে আপনার অপশন বেছে নিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
    "👑 <b>𝑷𝒐𝒘𝒆𝒓𝒆𝒅 𝑩𝒚 @devoloper54</b>\n\n" +
    "<b>╚══════ 👑 𝑷𝑹𝑬𝑴𝑰𝑼𝑴 𝑴𝑬𝑵𝑼 👑 ══════╝</b>";

  Bot.sendKeyboard(keyboard, welcomeText, { parse_mode: "html" })
}

