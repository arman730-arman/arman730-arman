/*CMD
  command: /pay_now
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

var method = params; 
var price = User.getProperty("buy_price"); // আপনার সেভ করা টাকার পরিমাণ

var bKashNumber = "01310101624"; 
var nagadNumber = "01883336954"; 

// মেথড অনুযায়ী ফটো এবং নম্বর সিলেক্ট
var photoUrl = (method == "Bkash") ? "https://i.ibb.co/4n5sp7jV/image.jpg" : "https://i.ibb.co/ZR1r2HjR/image.jpg";
var selectedNumber = (method == "Bkash") ? bKashNumber : nagadNumber;

var payText = 
  "<b>╔══════❖• 📲 •❖══════╗</b>\n" +
  "<b>      𝑷𝑨𝒀𝑴𝑬𝑵𝑻 𝑰𝑵𝑺𝑻𝑹𝑼𝑪𝑻𝑰𝑶𝑵      </b>\n" +
  "<b>╚══════❖• 📲 •❖══════╝</b>\n\n" +
  "💰 আপনার ডিপোজিট পরিমাণ: <b>" + price + " Taka</b>\n\n" +
  "🚀 নিচের <b>" + method + "</b> নাম্বারে টাকা <b>Send Money</b> করুন:\n\n" +
  "🔹 𝑵𝒖𝒎𝒃𝒆𝒓: <code>" + selectedNumber + "</code>\n" +
  "🔹 𝑻𝒚𝒑𝒆: Personal\n\n" +
  "⚠️ <b>সতর্কতা:</b> টাকা পাঠানো শেষ হলে নিচের বাটনে ক্লিক করে <b>স্ক্রিনশট</b> জমা দিন।\n" +
  "━━━━━━━━━━━━━━━━━━━━";

// মেসেজ এডিট করার মেথড
Api.editMessageMedia({
  message_id: request.message.message_id,
  media: {
    type: "photo",
    media: photoUrl,
    caption: payText,
    parse_mode: "html"
  },
  reply_markup: {
    inline_keyboard: [
      [{ text: "📥 স্ক্রিনশট পাঠান", callback_data: "/submit_trx" }],
      [{ text: "⬅️ 𝑩𝒂𝒄𝒌", callback_data: "⬅️ 𝑩𝒂𝒄𝒌" }]
    ]
  }
});

