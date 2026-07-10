/*CMD
  command: /submit_trx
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

// ================= SUBMIT PHOTO START =================
Bot.sendMessage("📸 আপনার পেমেন্টের সফল <b>স্ক্রিনশটটি (Photo)</b> এখানে পাঠান:", {parse_mode: "html"});

// ইউজার যা পাঠাবে তা 'final_verify' কমান্ডে চেক হবে
Bot.runCommand("final_verify");

