/*CMD
  command: /reject_dep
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
    text: "🤬 এই বাটনে চাপার সাহস কোথায় পেলি? এটা শুধু Admin এর জন্য!"
  });

  return;
}

//================= GET USER ID =================
var userId = params;

//================= SEND USER MESSAGE =================
Api.sendMessage({
  chat_id: userId,

  text:
    "<b>╔══❖ ❌ 𝑫𝑬𝑷𝑶𝑺𝑰𝑻 𝑹𝑬𝑱𝑬𝑪𝑻𝑬𝑫 ❌ ❖══╗</b>\n\n" +

    "😔 <b>দুঃখিত!</b>\n\n" +

    "🚫 আপনার Deposit Request Reject করা হয়েছে।\n\n" +

    "📩 বিস্তারিত জানতে Support Admin এর সাথে যোগাযোগ করুন।\n\n" +

    "<b>╚══❖ 💎 𝑪𝑶𝑫𝑰𝑵𝑮 𝑯𝑶𝑼𝑺𝑬 💎 ❖══╝</b>",

  parse_mode: "html"
});

//================= EDIT MESSAGE =================
Api.editMessageCaption({
  chat_id: request.message.chat.id,
  message_id: request.message.message_id,

  caption:
    request.message.caption +
    "\n\n━━━━━━━━━━━━━━━━━━━\n" +
    "❌ <b>Deposit Rejected By Admin</b>",

  parse_mode: "html"
});

//================= ALERT =================
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "❌ Deposit Rejected"
});
