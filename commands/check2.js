/*CMD
  command: check2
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

let stat = Bot.getProperty(""+user.telegramid+"?Ban");

if (stat=="ban"){
Bot.sendMessage("আপনাকে বট থেকে ব্যান করা হয়েছে ❌");
}else{
let channel = "@Bkash_Pay420";
let id = user.telegramid
Api.getChatMember({
chat_id : channel,
user_id : id,
on_result :"check3"
})
}
