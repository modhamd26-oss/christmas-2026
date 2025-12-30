const correctPassword = "2026";
const music = document.getElementById("music");

const messageText = `

بطوطه يا حبيبتي 🤍

عايز اقولك انك مكسبي الوحيد في السنه الجديده اللي احنا داخلينها
انت الوحيده اللي مبسوط بجد انك في حياتي ومعايا
ربنا يديمك ليا يا حبيبة عنيا

بصي يا حبيبتي انا مش مستني يوم زي ده علشان اقولك اني بحبببك
كل سنه وانتِ معايا 🤍
بصي انا بحبببك اووي وبحبك اكتر من نفسي وبعشقك حرفيا يا بطوط

مهما قولت كلام مش هيوصف اي حاجه من حبي ليكي
ربنا ميحرمنيش منك ابدا يا نور عيوني

انتي اقرب ليا حتى من نفسي
وبتمنى بجد تفضلي معايا العمر كله

انا يبختي بيكي يا بطوطتي والله
لانك حنينه وقلبك ابيض
وانتي بجد اجمل واحلى بنوته في العالم

حبك جوايا بيزيد كل يوم
وبفضل افكر فيكي واسرح فيكي بالساعات
وعايزك تعرفي ان عمري الجاي كله ملكك انتي لوحدك

بحبببك وبحب ضحكتك وبحبك بكل تفاصيلك
ولو فضلت اوصف واتكلم عنك العمر كله مش هقدر

انتي غيرتي حياتي
وخليتي كل ثانيه فيها ليها معنى
حياتي ملهاش معنى من غيرك يا روحي

ربنا يقدرني واسعدك العمر كله 🤍

بحببببببك يا بطوطه يا روح قلبي 🫂❤️

Happy New Year Batotty ♥️♥️♥️♥️♥️



Merry Christmas 🎄❤️
`;

let index = 0;

function unlock() {
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (pass === correctPassword) {
    document.getElementById("loginCard").classList.add("hidden");
    document.getElementById("messageCard").classList.remove("hidden");
    music.play();
    typeWriter();
  } else {
    error.innerText = "Wrong password 🎄";
  }
}

function typeWriter() {
  if (index < messageText.length) {
    document.getElementById("typedText").innerHTML += messageText.charAt(index);
    index++;
    setTimeout(typeWriter, 40);
  }
}
