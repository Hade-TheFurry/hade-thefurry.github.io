import qrcodegen from "nayuki-qr-code-generator";

const QRC = qrcodegen.QrCode;

const sillyLinks = [
    "https://www.ebay.de/sch/i.html?_nkw=femboy+thigh+highs",
    "https://www.ebay.de/sch/i.html?_nkw=unisex+over+knee+socks",
    "https://www.ebay.de/sch/i.html?_nkw=mens+thigh+high+socks",
    "https://www.ebay.de/sch/i.html?_nkw=striped+thigh+high+socks",
    "https://www.ebay.de/sch/i.html?_nkw=femboy+leg+warmers",
    "https://www.ebay.de/sch/i.html?_nkw=kawaii+thigh+high+socks"
];

const sillyModeCheckbox = document.querySelector('[name="sillymode"]');

const sillySocksButton = document.getElementById("sillycutesocksgenerator");

window.addEventListener("pageshow", () => {
    sillyModeCheckbox.checked = false;
    sillySocksButton.hidden = true;
});

sillyModeCheckbox.addEventListener("change", () => {
    sillySocksButton.hidden = !sillyModeCheckbox.checked;
})

sillySocksButton.addEventListener('click', () => {
    open(sillyLinks[Math.floor(Math.random() * sillyLinks.length)])
})