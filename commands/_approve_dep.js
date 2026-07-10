/*CMD
  command: /approve_dep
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

//================= ADMIN CHECK =================
var admin = 7833766898;

if (user.telegramid != admin) {

  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: "🤬 এই বাটনে চাপার সাহস কোথায় পেলি? এটা শুধু Admin এর জন্য!👌👈🖕"
  });

  return;
}

//================= GET DATA =================
var data = params.split(" ");

var userId = data[0];
var amount = parseFloat(data[1]);

//================= ADD BALANCE =================
var userBalance = Libs.ResourcesLib.anotherUserRes(
  "balance",
  userId
);

userBalance.add(amount);

//================= SEND USER MESSAGE =================
Api.sendMessage({
  chat_id: userId,

  text:
    "<b>╔══❖ ✅ 𝑫𝑬𝑷𝑶𝑺𝑰𝑻 𝑨𝑷𝑷𝑹𝑶𝑽𝑬𝑫 ✅ ❖══╗</b>\n\n" +

    "🎉 <b>আপনার Deposit Successfully Approved হয়েছে</b>\n\n" +

    "💰 <b>Added Balance:</b>\n" +
    "┗➤ " + amount + "৳\n\n" +

    "🚀 <i>এখন আপনি বটের সকল ফিচার ব্যবহার করতে পারবেন</i>\n\n" +

    "<b>╚══❖ 💎 𝑪𝑶𝑫𝑰𝑵𝑮 𝑯𝑶𝑼𝑺𝑬 💎 ❖══╝</b>",

  parse_mode: "html"
});

//================= EDIT CHANNEL MESSAGE =================
Api.editMessageCaption({
  chat_id: request.message.chat.id,
  message_id: request.message.message_id,

  caption:
    request.message.caption +
    "\n\n━━━━━━━━━━━━━━━━━━━\n" +
    "✅ <b>Deposit Approved By Admin</b>",

  parse_mode: "html"
});

//================= ALERT =================
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "✅ Deposit Approved"
});
