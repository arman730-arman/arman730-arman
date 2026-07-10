/*CMD
  command: 🎁 𝑫𝒂𝒊𝒍𝒚 𝑩𝒐𝒏𝒖𝒔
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

function canRun() {

  var last_run_at = User.getProperty("last_run_at")

  if (!last_run_at) {
    return true
  }

  var minutes = (Date.now() - last_run_at) / 1000 / 60
  var minutes_in_day = 24 * 60

  if (minutes < minutes_in_day) {

    var next = minutes_in_day - minutes

    var wait_hours = Math.floor(next / 60)
    next -= wait_hours * 60

    var wait_minutes = Math.floor(next)

    // ❌ BONUS ALREADY CLAIMED
    Api.sendMessage({
      text:
        "<b>╔══❖ ⛔ 𝑩𝑶𝑵𝑼𝑺 𝑨𝑳𝑹𝑬𝑨𝑫𝒀 𝑪𝑳𝑨𝑰𝑴𝑬𝑫 ⛔ ❖══╗</b>\n\n" +

        "🚫 <b>আপনি আজকের Daily Bonus ইতোমধ্যে নিয়েছেন!</b>\n\n" +

        "⏳ <b>পরবর্তী Bonus পেতে অপেক্ষা করুন:</b>\n" +
        "┗➤ 🕐 <b>" + wait_hours + " ঘন্টা " + wait_minutes + " মিনিট</b>\n\n" +

        "━━━━━━━━━━━━━━━━━━━\n" +

        "🎁 <i>প্রতিদিন মাত্র ১ বার Bonus Claim করা যাবে</i>\n\n" +

        "🚀 <i>নিয়মিত Bonus নিয়ে আপনার ইনকাম বাড়ান</i>\n\n" +

        "━━━━━━━━━━━━━━━━━━━\n\n" +

        "<b>╚══❖ 🌸 𝑩𝑲𝑨𝑺𝑯 𝑷𝑨𝒀 𝑩𝑶𝑻 🌸 ❖══╝</b>",

      parse_mode: "html"
    })

    return false
  }

  return true
}

// ================= CHECK BONUS =================
if (!canRun()) {
  return
}

// ================= SAVE TIME =================
User.setProperty("last_run_at", Date.now(), "integer")

// ================= ADD BONUS =================
let balance = Libs.ResourcesLib.userRes("balance")

balance.add(0.50)

// ================= SUCCESS MESSAGE =================
Api.sendMessage({
  text:
    "<b>╔══❖ 🎁 𝑫𝑨𝑰𝑳𝒀 𝑩𝑶𝑵𝑼𝑺 𝑪𝑳𝑨𝑰𝑴𝑬𝑫 🎁 ❖══╗</b>\n\n" +

    "🎉 <b>অভিনন্দন! আপনার Daily Bonus সফলভাবে যোগ হয়েছে</b>\n\n" +

    "💰 <b>𝑩𝑶𝑵𝑼𝑺 𝑨𝑴𝑶𝑼𝑵𝑻</b>\n" +
    "┗➤ 💸 <b>0.50 ৳</b>\n\n" +

    "👛 <b>Bonus আপনার Balance এ সফলভাবে যোগ করা হয়েছে</b>\n\n" +

    "━━━━━━━━━━━━━━━━━━━\n" +

    "🔁 <i>আবার Bonus নিতে ২৪ ঘন্টা পরে আসুন</i>\n\n" +

    "🚀 <i>প্রতিদিন Bonus নিয়ে দ্রুত ইনকাম বাড়ান</i>\n\n" +

    "━━━━━━━━━━━━━━━━━━━\n\n" +

    "<b>╚══❖ 💎 𝑩𝑲𝑨𝑺𝑯 𝑷𝑨𝒀 𝑩𝑶𝑻 💎 ❖══╝</b>",

  parse_mode: "html",

  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "🎁✨ 𝑩𝑶𝑵𝑼𝑺 𝑺𝑼𝑪𝑪𝑬𝑺𝑺 ✨🎁",
          callback_data: "/bonus"
        }
      ]
    ]
  }
})
