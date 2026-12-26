const monthlyBtn = document.querySelector("#Monthly");
const yearlyBtn = document.querySelector("#Yearly");
const Starterprice = document.querySelector("#Starter-price");
const Businessprice = document.querySelector("#Business-price");
const Proprice = document.querySelector("#Pro-price");
const promoip = document.querySelector("#Promo-code");
const applyBtn = document.querySelector("#apply-promo");
const promomessage = document.querySelector("#promo-message");

let isYearly = false;
let selectedPlan = "";

function updateprices() {
    if(isYearly)
    {
        Starterprice.textContent = "₹3588/year";
        Businessprice.textContent = "₹5988/year";
        Proprice.textContent = "₹10788/year";
    }
    else
    {
        Starterprice.textContent = "₹299/month";
        Businessprice.textContent = "₹499/month";
        Proprice.textContent = "₹899/month";
    }
}

monthlyBtn.addEventListener("Click",function () {
    isYearly = true;
    yearlyBtn.classList.remove("active");
    updateprices();
});

yearlyBtn.addEventListener("Click",function () {
    isYearly = false;
    monthlyBtn.classList.remove("active");
    updateprices();
});

document.querySelector("#apply-promo").addEventListener("Click", function () {
    const code = document.querySelector("#promo-code").value.trim();
    const message = document.querySelector("#promo-message");
    if (code !== "WSPL10")
    {
        message.textContent = "Wrong promo code";
    }
    else if(!isYearly)
    {
        message.textContent = "Valid only for yearly billing!";
    }
    else
    {
        message.textContent = "10% discount on Business or Pro";
        Business.textContent = "₹5390.10/year";
        Pro.textContent = "₹9790.20/year";
    }
});
