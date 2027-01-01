(() => {
  const actions = document.querySelector(".homepage-ayce .booking-actions, .menu-page-hero .hero-actions");
  if (!actions || document.getElementById("order-online")) return;

  const zh = document.documentElement.lang.startsWith("zh");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary-action order-trigger";
  button.textContent = zh ? "外賣點餐" : "Order Online";
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-controls", "order-online");

  const dialog = document.createElement("dialog");
  dialog.id = "order-online";
  dialog.setAttribute("aria-labelledby", "order-heading");
  dialog.innerHTML = `
    <form method="dialog"><button aria-label="${zh ? "關閉" : "Close"}" autofocus>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button></form>
    <h2 id="order-heading">${zh ? "外送與自取" : "Delivery & pickup"}</h2>
    <p>${zh ? "選擇平台，查看即時供應、優惠及取餐時間。" : "Choose a platform for availability, offers and pickup times."}</p>
    <nav aria-label="${zh ? "外賣平台" : "Ordering platforms"}">
      <a href="https://www.doordash.com/store/centre-street-japanese-hotpot-calgary-51124669/">DoorDash</a>
      <a href="https://www.ubereats.com/calgary/food-delivery/centre-street-japanese-hotpot-%E9%BC%8E%E9%91%BD%E7%81%AB%E9%8D%8B/ki4UsPbnUcO8ZWqpgGabkw/">Uber Eats</a>
      <a href="https://www.skipthedishes.com/centre-street-japanese-hotpot-centre-st-n">Skip</a>
      <a href="https://www.fantuanorder.com/en-US/store/Restaurant/ca-4285">${zh ? "飯團 Fantuan" : "Fantuan"}</a>
    </nav>
    <h3>${zh ? "外賣火鍋推薦" : "Hot pot favourites"}</h3>
    <p>${zh ? "番茄肥牛鍋、麻辣肥牛鍋、日式壽喜燒牛肉鍋" : "Tomato Beef, Spicy Beef or Sukiyaki Beef"}</p>
    <p><strong>${zh ? "自煮 $24.99 · 店家煮熟 $26.99" : "Cook at home $24.99 · Cooked for you $26.99"}</strong></p>
    <small>${zh ? "可在自選火鍋選湯底和 AAA 牛肉。價格未含稅、平台費及加料，供應與做法以平台為準。" : "Choose your broth and AAA beef under Build Your Own Hot Pot. Before tax, fees and extras. Options vary by platform."}</small>`;
  document.body.append(dialog);
  button.addEventListener("click", () => dialog.showModal());
  actions.insertBefore(button, actions.querySelector("a[href*='google.com/maps']"));
})();
