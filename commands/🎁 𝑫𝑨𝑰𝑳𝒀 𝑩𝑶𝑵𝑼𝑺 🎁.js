/*CMD
  command: 🎁 𝑫𝑨𝑰𝑳𝒀 𝑩𝑶𝑵𝑼𝑺 🎁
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

// ================= CONFIGURATION =================
// এডমিন প্যানেল থেকে সেট করা অ্যামাউন্ট নিবে, কিছু সেট করা না থাকলে ডিফল্ট ১ টাকা নিবে
var bonusAmount = parseFloat(Bot.getProperty("global_daily_bonus", "1")); 
var cooldownHours = 24;  // কত ঘণ্টা পর পর বোনাস নিতে পারবে

// ================= TIME CHECKING =================
var lastClaimed = User.getProperty("LastBonusClaimed");
var currentTime = new Date().getTime();
var cooldownTime = cooldownHours * 60 * 60 * 1000; // ২৪ ঘণ্টাকে মিলিসেকেন্ডে রূপান্তর

if (lastClaimed && (currentTime - lastClaimed < cooldownTime)) {
  
  // কত সময় বাকি আছে তা হিসাব করা
  var timeLeft = cooldownTime - (currentTime - lastClaimed);
  var hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));
  var minutesLeft = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

  Api.sendMessage({
    text: "<b>╔═════ ❌ 𝑨𝑳𝑹𝑬𝑨𝑫𝑒 𝑪𝑳𝑨𝑰𝑴𝑬𝑫 ═════╗</b>\n\n" +
          "⚠️ <b>আপনি ইতিমধ্যে আজকের বোনাস নিয়েছেন!</b>\n\n" +
          "⏳ <b>আবার বোনাস নিতে অপেক্ষা করুন:</b>\n" +
          "┗➤ <b>" + hoursLeft + " ঘণ্টা " + minutesLeft + " মিনিট</b>\n\n" +
          "<b>╚══════════════════════════════╝</b>",
    parse_mode: "html"
  });

} else {

  // ================= ADD BONUS TO BALANCE =================
  var userRes = Libs.ResourcesLib.userRes("balance");
  userRes.add(bonusAmount);

  // বর্তমান সময় সেভ করে রাখা
  User.setProperty("LastBonusClaimed", currentTime, "integer");

  // ================= SUCCESS MESSAGE =================
  Api.sendMessage({
    text: "<b>╔═══════ 🎉 𝑫𝑨𝑰𝑳𝒀 𝑩𝑶𝑵𝑼𝑺 🎉 ═══════╗</b>\n\n" +
          "🎁 <b>অভিনন্দন! আপনি দৈনিক বোনাস পেয়েছেন।</b>\n\n" +
          "💰 <b>𝑩𝒐𝒏𝒖𝒔 𝑨𝒎𝒐𝒖𝒏𝒕:</b>\n" +
          "┗➤ <b>+" + bonusAmount.toFixed(2) + " TK</b> সফলভাবে যোগ হয়েছে।\n\n" +
          "🚀 <i>আগামীকাল আবার এসে ক্লেইম করুন!</i>\n\n" +
          "👑 <b>𝑷𝒐𝒘𝒆𝒓𝒆𝒅 𝑩𝒚 @devoloper54</b>\n" +
          "<b>╚═══════ 💎 𝑻𝑯𝑨𝑵𝑲 𝒀𝑶𝑼 💎 ═══════╝</b>",
    parse_mode: "html"
  });

}

