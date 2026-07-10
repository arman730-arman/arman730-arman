/*CMD
  command: admin_set_tg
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

Api.sendMessage({
  text: "<b>╔════ ✨ 𝑻𝒆𝒍𝒆𝒈𝒓𝒂𝒎 𝑴𝒆𝒎𝒃𝒆𝒓 𝑹𝒂𝒕𝒆 ✨ ════╗</b>\n\n" +
        "👉 ১০ টাকা এবং ৫ টাকায় কত মেম্বার পাবে তা সেট করতে নিচের মতো ফরম্যাটে মেসেজ লিখুন।\n\n" +
        "💡 <b>১০ টাকার প্যাকেজ সেট করতে লিখুন:</b> <code>/set_tg_10 500</code>\n" +
        "💡 <b>৫ টাকার প্যাকেজ সেট করতে লিখুন:</b> <code>/set_tg_5 250</code>\n\n" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html"
});

