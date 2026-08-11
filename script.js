window.onload = function(){

    function setupGift(giftId, contentId){

        const gift = document.getElementById(giftId);
        const content = document.getElementById(contentId);

        gift.addEventListener("click", function(){

            gift.style.display = "none";
            content.style.display = "block";

        });
    }

    setupGift("gift1","content1");
    setupGift("gift2","content2");
    setupGift("gift3","content3");
    setupGift("gift4","content4");

};