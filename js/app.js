const advan = document.createElement("div");
advan.classList.add("advan");

const advanced = document.createElement("div");
advanced.classList.add("advanced", "container");

const advancedSta = document.createElement("div");
advancedSta.classList.add("advanced-sta");

const title = document.createElement("h3");
title.classList.add("advanced-sta-h3");
title.textContent = "Advanced Statistics";

const desc = document.createElement("p");
desc.classList.add("advanced-sta-p");
desc.textContent = "Track how your links are performing across the web with our advanced statistics dashboard.";

advancedSta.append(title, desc);

const advencedWrap = document.createElement("div");
advencedWrap.classList.add("advenced-wrap");

const line = document.createElement("div");
line.classList.add("line");
advencedWrap.appendChild(line);


const ul = document.createElement("ul");
ul.classList.add("advanced-menyu");


const li1 = document.createElement("li");
const section1 = document.createElement("div");
section1.classList.add("section1");

const section1Img = document.createElement("div");
section1Img.classList.add("section1-img");
const img1 = document.createElement("img");
img1.src = ("./img/1.svg");
section1Img.appendChild(img1);

const h41 = document.createElement("h4");
h41.classList.add("section-h4");
h41.textContent = "Brand Recognition";

const p1 = document.createElement("p");
p1.classList.add("section-p");
p1.textContent = "Boost your brand recognition with  each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.";

section1.append(section1Img, h41, p1);
li1.appendChild(section1);


const li2 = document.createElement("li");
const section2 = document.createElement("div");
section2.classList.add("section2");

const section2Img = document.createElement("div");
section2Img.classList.add("section2-img");
const img2 = document.createElement("img");
img2.src = ("./img/2.svg");
section2Img.appendChild(img2);

const h42 = document.createElement("h4");
h42.classList.add("section-h4");
h42.textContent = "Detailed Records";

const p2 = document.createElement("p");
p2.classList.add("section-p");
p2.textContent = "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.";

section2.append(section2Img, h42, p2);
li2.appendChild(section2);

const li3 = document.createElement("li");
const section3 = document.createElement("div");
section3.classList.add("section3");

const section3Img = document.createElement("div");
section3Img.classList.add("section3-img");
const img3 = document.createElement("img");
img3.src = ("./img/3.svg");
section3Img.appendChild(img3);

const h43 = document.createElement("h4");
h43.classList.add("section-h4");
h43.textContent = "Fully Customizable";

const p3 = document.createElement("p");
p3.classList.add("section-p");
p3.textContent = "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.";

section3.append(section3Img, h43, p3);
li3.appendChild(section3);


ul.append(li1, li2, li3);
advencedWrap.appendChild(ul);


advanced.append(advancedSta, advencedWrap);
advan.appendChild(advanced);


document.body.appendChild(advan);
