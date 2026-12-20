
const menu = [
    {
        category: "Special Food | स्पेशल पदार्थ",
        items: [
            ["Chole Bhature", "छोले भटुरे", 60, "chole bhature.jpg"],
            ["Dahi Vada", "दही वडा", 50, "dahi vada.jpg"],
            ["Kachori", "कचोरी", 20, "kachori.jpg"],
            ["Dahi Kachori", "दही कचोरी", 45, "dahi kachori.jpg"],
            ["Chole Kachori", "छोले कचोरी", 45, "chole kachori.jpg"]
        ]
    },
    {
        category: "Bhurji Pav | भुर्जी पाव",
        items: [
            ["Anda Bhurji", "अंडा भुर्जी", 40, "anda pav bhurji.jpg"]
        ]
    },
    {
        category: "Samosa | समोसा",
        items: [
            ["Samosa", "समोसा", 20, "samosa.jpg"],
            ["Samosa Pav", "समोसा पाव", 25, "samosa pav.jpg"],
            ["Dahi Samosa", "दही समोसा", 45, "dahi samosa.jpg"],
            ["Chole Samosa", "छोले समोसा", 45, "chole samosa.jpg"]
        ]
    },
    {
        category: "Bread Pakoda | ब्रेड पकोडा",
        items: [
            ["Bread Pakoda", "ब्रेड पकोडा", 25, "bread pakoda.jpg"],
            ["Crispy Bread Pakoda", "क्रिस्पी ब्रेड पकोडा", 30, "crispy bread pakoda.jpg"],
            ["Veg Puff", "वेज पफ", 25, "veg puff.jpg"]
        ]
    },
    {
        category: "Omelette | ऑम्लेट",
        items: [
            ["Bread Butter Omelette (Double)", "ब्रेड बटर ऑम्लेट (डबल)", 50, "bread omlet.jpg"]
        ]
    },
    {
        category: "Vada | वडा",
        items: [
            ["Vada", "वडा", 15, "vada pav.jpg"],
            ["Vada Pav", "वडा पाव", 20, "vada pav.jpg"],
            ["Crispy Vada", "क्रिस्पी वडा", 20, "crispy vada pav.jpg"],
            ["Crispy Vada Pav", "क्रिस्पी वडा पाव", 25, "crispy vada pav 1.jpg"]
        ]
    },
    {
        category: "Beverages | पेये",
        items: [
            ["Chaas", "छास", 12, "chass.jpg"],
            ["Special Lassi", "स्पेशल लस्सी", 20, "lassi.jpg"],
            ["Mango Lassi", "मँगो लस्सी", 25, "mango lassi.jpg"],
            ["Mineral Water (½ Ltr.)", "मिनरल वॉटर", 10, "water.jpg"]
        ]
    },
    {
        category: "Desserts | गोड पदार्थ",
        items: [
            ["Jalebi (125 gm)", "जलेबी (१२५ ग्रॅम)", 40, "jalebi.jpg"],
            ["Jalebi (250 gm)", "जलेबी (२५० ग्रॅम)", 75, "jalebi.jpg"],
            ["Dhokla (125 gm)", "ढोकळा (१२५ ग्रॅम)", 35, "dhokla.jpg"]
        ]
    }
];

// Menu categories and food cards
const menuContainer = document.getElementById("menu-categories");

if (menuContainer) {
    menuContainer.innerHTML = menu.map(group => `
        <div class="menu-category">
            <h3>${group.category}</h3>
            <div class="menu-grid">
                ${group.items.map(item => `
                    <div class="menu-card">
                        <img
                            src="images/${item[3]}"
                            alt="${item[0]}"
                            onerror="this.style.display='none'"
                        >
                        <h4>${item[0]}</h4>
                        <p>${item[1]}</p>
                        <strong>₹${item[2]}</strong>
                    </div>
                `).join("")}
            </div>
        </div>
    `).join("");
}

// Professional Menu Price Card
const priceCard = document.getElementById("menu-price-card");

if (priceCard) {
    priceCard.innerHTML = `
        <h3>✦ CITY SAMOSA ✦</h3>
        <p class="marathi-title">सिटी समोसा</p>
        ${menu.map(group => `
            <div class="menu-price-category">
                <h4>${group.category}</h4>
                ${group.items.map(item => `
                    <div class="menu-price-row">
                        <span>
                            ${item[0]}<br>
                            <small>${item[1]}</small>
                        </span>
                        <strong>₹${item[2]}</strong>
                    </div>
                `).join("")}
            </div>
        `).join("")}
        <p class="menu-price-footer">
            Thank You! Visit Again ❤️
        </p>
    `;
}

// About Us - Shop Photos
const shopGallery = document.getElementById("shop-gallery");

if (shopGallery) {
    const shopImages = [
        "image1.jpeg",
        "image2.jpeg",
        "image3.jpeg",
        "image4.jpeg",
        "image5.jpeg",
        "image6.jpeg",
        "image7.jpeg",
        "image8.jpeg",
        "image9.jpeg",
        "image10.jpeg",
        "image11.jpeg",
        "image12.jpeg",
        "image13.jpeg",
        "new image1.jpeg",
        "new image2.jpeg",
        "new image3.jpeg",
        "new image4.jpeg",
        "new image5.jpeg",
        "new vedio.mp4"
    ];

    shopGallery.innerHTML = shopImages.map((photo, index) => `
        <div class="gallery-item">
            <img
                src="images/${photo}"
                alt="City Samosa Shop Photo ${index + 1}"
                loading="lazy"
                onerror="this.parentElement.style.display='none'"
            >
        </div>
    `).join("");
}

// About Us - Shop Video
const shopVideos = document.getElementById("shop-videos");

if (shopVideos) {
    shopVideos.innerHTML = `
        <div class="gallery-item">
            <video controls preload="metadata" playsinline>
                <source src="images/new video.mp4" type="video/mp4">
                Your browser does not support this video.
            </video>
        </div>
    `;
}
// Open and close photo/video galleries
function toggleGallery(id) {
    const gallery = document.getElementById(id);

    if (gallery.style.display === "none") {
        gallery.style.display = "grid";
    } else {
        gallery.style.display = "none";
    }
}