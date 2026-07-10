/*CMD
  command: 💸 𝑴𝒀 𝑩𝑨𝑳𝑨𝑵𝑪𝑬 💸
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

// ================= USER DATA =================
var res_balance = Libs.ResourcesLib.userRes("balance");

// 💰 Balance Check
var balanceVal = res_balance.value() ? res_balance.value() : 0;

// 👥 Total Referrals
var refVal = Libs.ReferralLib.getRefCount();

// 📦 Total Orders Counting (ইউজারের নিজস্ব মোট অর্ডার সংখ্যা)
var totalOrders = User.getProperty("total_orders_count", 0);

// ================= CLEAN PREMIUM PHOTO UI =================
Api.sendPhoto({
  photo: "https://i.postimg.cc/x8RgpHrV/file-0000000033b47207a0f9cd690e653627.png", 

  caption:
    "<b>╔═══════ 🌸 𝑺𝑶𝑪𝑰𝑨𝑳 𝑳𝑰𝑿𝑬 𝑩𝑶𝑻 🌸 ═══════╗</b>\n\n" +
    "👤 <b>𝑼𝒔𝒆𝒓 𝑵𝒂𝒎𝒆:</b> <i>" + user.first_name + "</i>\n" +
    "🆔 <b>𝑨𝒄𝒄𝒐𝒖𝒏𝒕 𝑰𝑫:</b> <code>" + user.telegramid + "</code>\n\n" +
    "✨ ━━━━━━ 𝒀𝑶𝑼𝑹 𝑺𝑻𝑨𝑻𝑺 ━━━━━━ ✨\n\n" +
    "💳 <b>𝑴𝒐𝒕 𝑩𝒂𝒍𝒂𝒏𝒄𝒆:</b> <code>" + balanceVal.toFixed(2) + " Taka</code>\n" +
    "👥 <b>𝑴𝒐𝒕 𝑹𝒆𝒇𝒆𝒓:</b> <code>" + refVal + " User</code>\n" +
    "📦 <b>𝑴𝒐𝒕 𝑶𝒓𝒅𝒆𝒓:</b> <code>" + totalOrders + " Order</code>\n\n" +
    "👑 <b>𝑷𝒐𝒘𝒆𝒓𝒆𝒅 𝑩𝒚 @devoloper54</b>\n" +
    "<b>╚═══════ 💎 𝑷𝑹𝑬𝑴𝑰𝑼𝑴 𝑷𝑹𝑶𝑭𝑰𝑳𝑬 💎 ═══════╝</b>",

  parse_mode: "html"
});

