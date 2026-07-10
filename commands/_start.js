/*CMD
  command: /start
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

// ================= CHANNEL LIST =================
var channels = [
  "@Tkclubvipteam",
  "@Mini_CashOut_Official_Channel",
  "@Bkash_Pay420",
  "@realmoneybot6"
];

var joinTexts = [
  "🦋𝑱𝒐𝒊𝒏 𝑶𝒇𝒇𝒊𝒄𝒊𝒂𝒍🦋",
  "🦋𝑱𝒐𝒊𝒏 𝑶𝒇𝒇𝒊𝒄𝒊𝒂𝒍🦋",
  "🦋𝑱𝒐𝒊𝒏 𝑶𝒇𝒇𝒊𝒄𝒊𝒂𝒍🦋",
  "🦋𝑱𝒐𝒊𝒏 𝑶𝒇𝒇𝒊𝒄𝒊𝒂𝒍🦋"
];


// ================= INLINE BUTTON BUILD =================
var inlineButtons = [];
var row = [];

for (var i = 0; i < channels.length; i++) {

  row.push({
    text: joinTexts[i],
    url: "https://t.me/" + channels[i].replace("@", "")
  });

  if (row.length == 2) {
    inlineButtons.push(row);
    row = [];
  }
}

if (row.length > 0) {
  inlineButtons.push(row);
}

inlineButtons.push([
  { text: "🦋 𝑱𝒐𝒊𝒏𝒆𝒅 🦋", callback_data: "joined" }
]);


// ================= SEND MESSAGE =================
Api.sendMessage({
  text:
    "<b>📢 সব চ্যানেলে জয়েন করা বাধ্যতামূলক</b>\n\n" +
    "⬇ নিচের বাটনে ক্লিক করে জয়েন করুন\n" +
    "✔️ জয়েন শেষে 'Joined' চাপুন",
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: inlineButtons }
});


// ================= REFERRAL CHECK =================
var hh = user.username ? "[@" + user.username + "]" : "";

// নিজের রেফার
function touchingOwnLink() {
  Bot.sendMessage("❌ নিজের রেফার নিজে ব্যবহার করা যাবে না!");
}

// referral success
function attractedByUser(refUser) {
  Api.sendMessage({
    chat_id: refUser.telegramid,
    text:
      "<b>🎉 নতুন রেফার পেয়েছেন!</b>\n\n" +
      "👤 <a href='tg://user?id=" +
      user.telegramid +
      "'>" +
      user.first_name +
      "</a> " +
      hh +
      "\n\n" +
      "💰 সে জয়েন করলে আপনি রিওয়ার্ড পাবেন",
    parse_mode: "html"
  });
}

// already user
function alreadyStarted() {
  Bot.sendMessage("🚫 আপনি আগেই বট চালু করেছেন");
}


// ================= REF SYSTEM =================
RefLib.track({
  onTouchOwnLink: touchingOwnLink,
  onAtractedByUser: attractedByUser,
  onAlreadyAttracted: alreadyStarted,
  linkPrefix: "Bot"
});


// ================= USER COUNT =================
if (!User.getProperty("UserDone")) {

  User.setProperty("UserDone", true, "boolean");

  var stat = Libs.ResourcesLib.anotherChatRes("status", "global");
  stat.add(1);

  Api.sendMessage({
    chat_id: 7833766898,
    text:
      "➕ <b>New User Joined</b>\n\n" +
      "👤 <a href='tg://user?id=" +
      user.telegramid +
      "'>" +
      user.first_name +
      "</a> " +
      hh +
      "\n\n" +
      "🆔 <code>" + user.telegramid + "</code>\n\n" +
      "📊 Total: " + stat.value(),
    parse_mode: "html"
  });
}


// ================= ALL USERS SAVE (FIXED) =================
var allUsers = Bot.getProperty("allUsers");

if (!allUsers) {
  allUsers = [];
}

var userId = user.telegramid.toString();

if (!allUsers.includes(userId)) {
  allUsers.push(userId);
  Bot.setProperty("allUsers", allUsers, "json");
}
