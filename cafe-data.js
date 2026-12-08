// =====================================================================
//  CAFE DATA: the only file you need to edit.
//  Change the text between the quotes, save, and refresh the page.
// =====================================================================

window.CAFE = {
  name: "The Thousand Beans",
  subtitle: "Lab Coffee",
  taglineVi: "Cà phê đặc sản, pha thủ công giữa một con hẻm xanh ở Sài Gòn",
  taglineEn: "Specialty coffee, brewed by hand in a green Saigon alley",

  address: "506/15/27 3 Tháng 2, Diên Hồng, Hồ Chí Minh 700000, Vietnam",
  mapsLink: "https://maps.app.goo.gl/cQo8vB8X4BtYSMe47",
  mapsQuery: "The Thousand Beans, 506/15/27 3 Tháng 2, Hồ Chí Minh",
  phone: "0914678454",
  zaloPhone: "0914678454",            // assumed to be the same as the phone number
  facebook: "https://www.facebook.com/thethousandbeans/",
  instagram: "https://www.instagram.com/thethousand_beans/",
  // Booking form: paste the Google Apps Script web app link here (see booking-backend/SETUP-BOOKINGS.md).
  // Leave it empty and the form falls back to copying a message for Zalo.
  bookingEndpoint: "",

  // Google "Place ID" of the cafe. Find it at:
  // https://developers.google.com/maps/documentation/places/web-service/place-id
  // With it, "Write a review" opens Google's review box directly.
  // Left empty, the button opens the cafe on Google Maps instead.
  googlePlaceId: "",

  // ---------------------------------------------------------------
  // REVIEWS: real reviews from the cafe's Google listing.
  //  - Keep the reviewer's own words. Never write or edit reviews yourself.
  //  - name: the reviewer's name as Google shows it (optional).
  //  - photo: the picture shown beside the review (a file in images/).
  //  - A blank line inside the text starts a new paragraph.
  // ---------------------------------------------------------------
  reviews: [
    {
      name: "", stars: 5, photo: "images/lounge.jpg",
      text: "It's cafe. It's Aesthetic coffee shop. Nice drink, nice decoee, interior and atmosphere. Also their service was quite nice. I visited here after break fast, and was really Comfortable. Price was also reasonable. Let's say it's good cafe. I hope this kinda cafe would be close to my house..."
    },
    {
      name: "", stars: 5, photo: "images/hero-whipped-coffee.jpg",
      text: "For a coffee shop it has its own unique atmosphere and its drinks are also quite refreshing.. Ibhad a regular milk coffee and then a cantaloupe one for dessert. Had very nice floral scents."
    },
    {
      name: "", stars: 5, photo: "images/big-table.jpg",
      text: "This coffee shop is a little tucked away, peaceful and is very aesthetically pleasing. The coffee and cocktail that I had ordered tasted great and is very unique. The chocolate mint iced cappuccino was not too sweet and was delicious! The cocktail was also very refreshing and was super photogenic with its garnish. The girl running the bar was sweet and delivered my drinks straight to the table so that was nice compared to big chain where you get a buzzer. There\u2019s an upstairs area here too and I saw many people on their laptop studying. 10/10!"
    },
    {
      name: "", stars: 5, photo: "images/stone-nook.jpg",
      text: "Cozy place, quiet, coffee tastes amazing, friendly staff, plenty tables to work or study. Highly recommend!\nAnd there's a cat!!\nWhat's not to love"
    },
    {
      name: "", stars: 5, photo: "images/rattan-lamps.jpg",
      text: "The caf\u00e9 stretches over two floors: the ground level for chilling with friends, soft music, and good people\u2011watching, and the upstairs for focused work or long coffee\u2011tasting sessions in a quieter, more relaxed setting.\n\nThis time, I ordered the Black Forest coffee instead of my usual bac xiu and it lived up to the name. It\u2019s like drinking a dessert in a glass: rich, slightly sweet paired with a soft, cherry syrup that balances the coffee\u2019s natural bitterness really well."
    },
    {
      name: "", stars: 5, photo: "images/cold-drip.jpg",
      text: "We ordered cold brews, one with orange and one with lychee flavored. Both of them were great. It is a cozy coffee shop and the staff is friendly."
    },
    {
      name: "", stars: 5, photo: "images/espresso-bar.jpg",
      text: "Actually one the best flat white in HCMC and definitely hidden gem\ud83e\udd79 They have many type of coffee beans, and very high quality. The staff are friendly, good vibes! Love this place"
    },
    {
      name: "", stars: 5, photo: "images/pour-over-bar.jpg",
      text: "Organic, specialty hidden gem in Ho Chi Minh. A MUST TRY. Two floors of aromatic scents of fresh coffee lovers. Great ambience of relaxing and chill setting. The cold brews are so fresh and tasty. I love all their teas. So refreshing and freshly made. Very clean and healthy drinks. Cute little spot for dates and causal businesses meetings. And the staff are super friendly and knowledgeable. I come here everyday for my daily dose of phin coffee! Thank You Nhan for the most memorable experience!"
    }
  ],

  grabFood: "",                       // GrabFood shop link (leave empty to hide)
  shopeeFood: "",                     // ShopeeFood shop link (leave empty to hide)

  // Opening hours. days: 0 = Sunday ... 6 = Saturday. Times are 24-hour, Vietnam time.
  // (Taken from the sign on the front door: Open 7:30 AM, Close 10:00 PM.)
  hours: [
    { vi: "Mỗi ngày", en: "Every day", days: [0, 1, 2, 3, 4, 5, 6], open: "07:30", close: "22:00" }
  ],

  // ---------------------------------------------------------------
  // MENU: copied from the cafe's printed drink menu.
  //  - price: a number in VND (e.g. 45000). Prices include 8% VAT.
  //  - photo: optional. Drinks with a photo show as a picture card,
  //    drinks without one show in the list underneath.
  //  - descVi / descEn: optional short line about what is in the drink.
  //  - noteVi / noteEn on a category: a short line shown above it.
  // ---------------------------------------------------------------
  menuIsDraft: false,
  menuNoteVi: "Giá đã bao gồm 8% VAT",
  menuNoteEn: "Prices include 8% VAT",

  menu: [
    {
      vi: "Cà phê Phin", en: "Phin coffee",
      noteVi: "70% Robusta, 30% Arabica, rang vừa đậm tại quán, pha bằng phin. Nóng hoặc đá.",
      noteEn: "70% Robusta, 30% Arabica, roasted medium-dark in-house, brewed in a phin. Hot or iced.",
      items: [
        { vi: "Phin đen", en: "Black phin coffee", price: 45000, photo: "images/menu/phin.jpg" },
        { vi: "Phin sữa", en: "Phin coffee with condensed milk", price: 50000 },
        { vi: "Phin bạc xỉu", en: "Phin bạc xỉu (more milk, less coffee)", price: 55000 }
      ]
    },
    {
      vi: "Cà phê Việt Nam", en: "Vietnamese coffee",
      noteVi: "Nóng hoặc đá.", noteEn: "Hot or iced.",
      items: [
        { vi: "Cà phê đen", en: "Black coffee", price: 45000, photo: "images/menu/den.jpg" },
        { vi: "Cà phê sữa", en: "Coffee with condensed milk", price: 50000, photo: "images/menu/sua.jpg" },
        { vi: "Bạc xỉu", en: "Bạc xỉu (milk with a little coffee)", price: 55000, photo: "images/menu/bacxiu.jpg" },
        { vi: "Cà phê dừa", en: "Coconut coffee", price: 60000, photo: "images/menu/dua.jpg" },
        { vi: "Cà phê muối", en: "Salted cream coffee", price: 60000, photo: "images/menu/muoi.jpg" },
        { vi: "Cà phê trứng", en: "Egg coffee", price: 60000, photo: "images/menu/trung.jpg" }
      ]
    },
    {
      vi: "Espresso", en: "Espresso",
      noteVi: "100% Arabica, rang vừa. Nóng hoặc đá.", noteEn: "100% Arabica, medium roast. Hot or iced.",
      items: [
        { vi: "Espresso", en: "Espresso", price: 45000, photo: "images/menu/espresso.jpg" },
        { vi: "Americano", en: "Americano", price: 60000, photo: "images/menu/americano.jpg" },
        { vi: "Latte", en: "Latte", price: 60000, photo: "images/menu/latte.jpg" },
        { vi: "Cappuccino", en: "Cappuccino", price: 60000, photo: "images/menu/cappuccino.jpg" },
        { vi: "Flat white", en: "Flat white", price: 60000, photo: "images/menu/flatwhite.jpg" },
        { vi: "Affogato", en: "Affogato", price: 65000, photo: "images/menu/affogato.jpg",
          descVi: "Espresso rót lên kem", descEn: "Espresso poured over ice cream" }
      ]
    },
    {
      vi: "Inspired Espresso", en: "Inspired Espresso",
      noteVi: "Nóng hoặc đá.", noteEn: "Hot or iced.",
      items: [
        { vi: "Marshmallow Cappuccino", en: "Marshmallow Cappuccino", price: 65000, photo: "images/menu/marshmallow.jpg",
          descVi: "Espresso, quế, kẹo marshmallow và sốt chocolate", descEn: "Espresso, cinnamon, chocolate sauce and marshmallow" },
        { vi: "Mint Chocolate Cappuccino", en: "Mint Chocolate Cappuccino", price: 65000, photo: "images/menu/mintchoc.jpg",
          descVi: "Espresso, bạc hà và sốt chocolate", descEn: "Espresso, mint syrup, chocolate sauce" },
        { vi: "Rosé Cappuccino", en: "Rosé Cappuccino", price: 65000, photo: "images/menu/rose.jpg",
          descVi: "Espresso, hoa hồng và caramel", descEn: "Espresso, rose syrup, caramel sauce" },
        { vi: "Cha Cha Cappuccino", en: "Cha Cha Cappuccino", price: 70000, photo: "images/menu/chacha.jpg",
          descVi: "Espresso, matcha và kem cà phê", descEn: "Espresso, matcha and coffee cream" },
        { vi: "Tonic Espresso", en: "Tonic Espresso", price: 65000, photo: "images/menu/tonic.jpg",
          descVi: "Espresso và soda tonic", descEn: "Espresso and tonic soda" }
      ]
    },
    {
      // HAND DRIP: copied from the bean board on the bar. The beans change from time to time:
      // edit, add or remove entries here. region/process/varietal/altitude show on the coffee page.
      id: "handdrip",
      vi: "Hand drip", en: "Hand drip",
      noteVi: "Pha V60 hoặc espresso. Arabica và Liberica Việt Nam, rang nhạt đến vừa nhạt. Hạt thay đổi theo mùa.",
      noteEn: "Brewed as V60 or espresso. Vietnamese Arabica and Liberica, light to medium-light roast. The beans change from time to time.",
      items: [
        { vi: "Đơn Dương Slow Honey", en: "Đơn Dương Slow Honey", price: 60000, photo: "images/menu/handdrip.jpg",
          region: "Đơn Dương (Proh Farm)", process: "Honey", varietal: "Catimor", altitude: "1200–1500m",
          descVi: "Cam chanh, mật ong, hoa, sô-cô-la sữa, trái cây khô, ngọt", descEn: "Citrus, honey, floral, milk chocolate, dried fruit, sweet" },
        { vi: "THA1 Đơn Dương", en: "THA1 Đơn Dương", price: 60000,
          region: "Đơn Dương (Proh Farm)", process: "Honey", varietal: "Catimor", altitude: "1200–1500m",
          descVi: "Cam, mật ong, hoa, trái cây khô, ngọt, thân cân bằng", descEn: "Orange, honey, floral, dried fruit, sweet, balanced body" },
        { vi: "Yellow Bourbon", en: "Yellow Bourbon", price: 65000,
          region: "Cầu Đất, Lâm Đồng", process: "Honey", varietal: "Yellow Bourbon", altitude: "1200–1500m",
          descVi: "Cam chanh, cam, nho khô, ngọt", descEn: "Citrus, orange, raisin, sweet" },
        { vi: "Anaerobic Natural", en: "Anaerobic Natural", price: 65000,
          region: "Đơn Dương (Proh Farm)", process: "Anaerobic Natural", varietal: "Catimor", altitude: "1200–1500m",
          descVi: "Cam chanh, táo, hoa, trái cây chín, chua sáng", descEn: "Citrus, apple, floral, overripe fruit, high acidity" },
        { vi: "Liberica QT", en: "Liberica QT", price: 65000,
          region: "Gia Lai (Fair Farm)", process: "Natural – Anaerobic", varietal: "Liberica", altitude: "800–1000m",
          descVi: "Mít, quả mọng, xoài, trà, hậu ngọt kéo dài", descEn: "Jackfruit, berry, mango, tea, long-lasting sweetness" }
      ]
    },
    {
      vi: "Coldbrew", en: "Cold brew",
      noteVi: "100% Arabica, rang vừa nhạt.", noteEn: "100% Arabica, medium-light roast.",
      items: [
        { vi: "Coldbrew Original", en: "Cold brew Original", price: 55000, photo: "images/menu/coldbrew.jpg" },
        { vi: "Coldbrew chai", en: "Bottled cold brew", price: 70000, photo: "images/menu/cb-bottle.jpg",
          descVi: "Chai 250ml, 100% Arabica", descEn: "250 ml bottle, 100% Arabica" },
        { vi: "Kombucha Brew", en: "Kombucha Brew", price: 60000, photo: "images/menu/kombucha-brew.jpg",
          descVi: "Coldbrew và trà Kombucha", descEn: "Cold brew and kombucha tea" },
        { vi: "Milk Brew", en: "Milk Brew", price: 60000, photo: "images/menu/milkbrew.jpg",
          descVi: "Coldbrew và sữa", descEn: "Cold brew and milk" },
        { vi: "Coconut Brew", en: "Coconut Brew", price: 60000, photo: "images/menu/coconutbrew.jpg",
          descVi: "Coldbrew và dừa", descEn: "Cold brew and coconut" },
        { vi: "My Goût", en: "My Goût", price: 65000, photo: "images/menu/mygout.jpg",
          descVi: "Coldbrew, vải và bạc hà", descEn: "Cold brew, lychee and mint" },
        { vi: "Golden Brew", en: "Golden Brew", price: 65000, photo: "images/menu/golden.jpg",
          descVi: "Coldbrew, chanh và cam", descEn: "Cold brew, lemon and orange juice" },
        { vi: "Black Forest", en: "Black Forest", price: 65000, photo: "images/menu/blackforest.jpg",
          descVi: "Coldbrew và phúc bồn tử", descEn: "Cold brew and raspberry" },
        { vi: "Seasonal Brew", en: "Seasonal Brew", price: 65000,
          descVi: "Thay đổi theo mùa, hỏi quầy bar nhé", descEn: "Changes with the season, ask at the bar" }
      ]
    },
    {
      vi: "Color Beans", en: "Color Beans",
      noteVi: "Nitro coldbrew: cà phê ủ lạnh nạp khí nitơ, mịn và có lớp bọt như bia.",
      noteEn: "Nitro cold brew: cold brew charged with nitrogen, silky with a creamy, beer-like head.",
      items: [
        { vi: "Gambling Dragon", en: "Gambling Dragon", price: 65000, photo: "images/menu/dragon.jpg",
          descVi: "Nitro coldbrew, thanh long, vải", descEn: "Nitro cold brew, dragon fruit, lychee" },
        { vi: "YSL", en: "YSL", price: 65000, photo: "images/menu/ysl.jpg",
          descVi: "Nitro coldbrew, thơm", descEn: "Nitro cold brew, pineapple" },
        { vi: "Green Valley", en: "Green Valley", price: 65000, photo: "images/menu/greenvalley.jpg",
          descVi: "Nitro coldbrew, táo xanh", descEn: "Nitro cold brew, green apple" },
        { vi: "Sunflower", en: "Sunflower", price: 65000, photo: "images/menu/sunflower.jpg",
          descVi: "Nitro coldbrew, dưa lưới", descEn: "Nitro cold brew, cantaloupe" },
        { vi: "Red Dress", en: "Red Dress", price: 65000, photo: "images/menu/reddress.jpg",
          descVi: "Nitro coldbrew, dâu, chanh dây", descEn: "Nitro cold brew, strawberry, passion fruit" },
        { vi: "Multi Color", en: "Multi Color", price: 80000, photo: "images/menu/multicolor.jpg",
          descVi: "Sữa chua, trái cây, ngũ cốc", descEn: "Yogurt, fruit and cereal" },
        { vi: "Nitro Coldbrew", en: "Nitro Cold Brew", price: 55000 },
        { vi: "Mai An Tiêm", en: "Mai An Tiêm", price: 65000,
          descVi: "Nitro coldbrew, dưa hấu", descEn: "Nitro cold brew, watermelon" }
      ]
    },
    {
      vi: "Trà trái cây", en: "Fruit tea",
      items: [
        { vi: "Blazing Flower Tea", en: "Blazing Flower Tea", price: 60000, photo: "images/menu/blazing.jpg",
          descVi: "Trà hibiscus, mứt yuzu, quế", descEn: "Hibiscus tea, yuzu jam, cinnamon" },
        { vi: "Berry Rose Tea", en: "Berry Rose Tea", price: 60000, photo: "images/menu/berryrose.jpg",
          descVi: "Trà lài, mứt dâu, hoa hồng", descEn: "Jasmine tea, berry jam and rose syrup" },
        { vi: "Lemongrass Mango Tea", en: "Lemongrass Mango Tea", price: 60000, photo: "images/menu/lemongrass.jpg",
          descVi: "Trà lài, mứt xoài, hibiscus và sả", descEn: "Jasmine tea, mango jam, hibiscus and lemongrass" },
        { vi: "Coconut Thai Tea", en: "Coconut Thai Tea", price: 65000, photo: "images/menu/thaitea.jpg",
          descVi: "Dừa, trà Thái", descEn: "Coconut, Thai tea" },
        { vi: "Lychee Flavour Tea", en: "Lychee Flavour Tea", price: 60000, photo: "images/menu/lycheetea.jpg",
          descVi: "Trà lài, vải và dưa leo", descEn: "Jasmine tea, lychee and cucumber" },
        { vi: "Tamarind Orange Tea", en: "Tamarind Orange Tea", price: 60000, photo: "images/menu/tamarind.jpg",
          descVi: "Trà lài, cam và mứt me", descEn: "Jasmine tea, orange and candied tamarind" }
      ]
    },
    {
      vi: "Kombucha", en: "Kombucha",
      items: [
        { vi: "Kombucha Dâu", en: "Strawberry Kombucha", price: 60000, photo: "images/menu/kb-straw.jpg" },
        { vi: "Kombucha Vải", en: "Lychee Kombucha", price: 60000, photo: "images/menu/kb-lychee.jpg" },
        { vi: "Kombucha Original", en: "Original Kombucha", price: 55000, photo: "images/menu/kb-original.jpg" }
      ]
    },
    {
      vi: "Trà ấm", en: "Tea pot",
      items: [
        { vi: "Kim Tuyên", en: "Kim Tuyên oolong", price: 60000, photo: "images/menu/teapot.jpg" },
        { vi: "Sen", en: "Lotus tea", price: 60000 },
        { vi: "Đông trùng hạ thảo", en: "Cordyceps tea", price: 65000 },
        { vi: "Cascara", en: "Cascara (coffee cherry tea)", price: 55000 }
      ]
    },
    {
      vi: "Khác", en: "Others",
      noteVi: "Nóng hoặc đá.", noteEn: "Hot or iced.",
      items: [
        { vi: "Matcha Latte", en: "Matcha Latte", price: 60000, photo: "images/menu/matcha-latte.jpg" },
        { vi: "Choco Latte", en: "Chocolate Latte", price: 60000 },
        { vi: "Sữa tươi", en: "Milk", price: 55000 },
        { vi: "Kem", en: "Ice cream", price: 55000 },
        { vi: "Nước ép", en: "Fresh juice", price: 60000 }
      ]
    },
    {
      // BEANS TO TAKE HOME: 250g bags roasted at the cafe. Add a price (e.g. 180000) when known.
      id: "beans",
      vi: "Hạt mang về", en: "Beans to take home",
      noteVi: "Túi 250g, rang tại quán, 100% tự nhiên, không phụ gia.",
      noteEn: "250 g bags, roasted in-house, 100% natural, no additives.",
      items: [
        { vi: "Hạt Phin", en: "Phin blend", price: null, photo: "images/menu/beans.jpg",
          descVi: "70% Robusta, 30% Arabica, rang vừa đậm", descEn: "70% Robusta, 30% Arabica, medium-dark roast" },
        { vi: "Hạt Espresso", en: "Espresso beans", price: null,
          descVi: "100% Arabica, rang vừa", descEn: "100% Arabica, medium roast" },
        { vi: "Hạt Cold Brew", en: "Cold brew beans", price: null,
          descVi: "100% Arabica, rang vừa nhạt", descEn: "100% Arabica, medium-light roast" }
      ]
    },
    {
      vi: "Thêm", en: "Extras",
      items: [
        { vi: "Thêm 1 shot espresso", en: "Extra espresso shot", price: 15000 },
        { vi: "Thêm sữa đặc", en: "Extra condensed milk", price: 10000 },
        { vi: "Thêm sữa tươi", en: "Extra fresh milk", price: 15000 }
      ]
    }
  ]
};
