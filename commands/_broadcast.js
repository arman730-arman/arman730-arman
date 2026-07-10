/*CMD
  command: /broadcast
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

var admin = 7833766898;

if (user.telegramid != admin) {
  Bot.sendMessage("❌ আপনি admin নন!");
  return;
}

// 👑 [KEYBOARD FIX]: force_reply রিমুভ করা হলো যাতে মেইন কিবোর্ড মেনু গায়েব না হয়
Api.sendMessage({
  chat_id: chat.chatid,
  text: "<b>╔════════════════════════════╗\n" +
        "   📢   𝑨𝑫𝑴𝑰𝑵  𝑩𝑹𝑶𝑨𝑫𝑪𝑨𝑺𝑻   👑\n" +
        "╚════════════════════════════╝</b>\n\n" +
        "💡 <i>বস, আপনার ব্রডকাস্ট মেসেজটি (Text বা Photo) নিচে টাইপ করে বা সেন্ড করে দিন:</i>",
  parse_mode: "html"
});

// পরবর্তী ইনপুট রিসিভ করার কমান্ড রান করা হলো
Bot.runCommand("/broadcast1");

