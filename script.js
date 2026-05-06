const cardsData = [
    { 
        id: 1, 
        title: "Milk Shake", 
        desc: "Chocolate oreo thick shake with cream",
        price: "Rs 350",
        img1: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400",
        img2:  "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400"
    },
    { 
        id: 2, 
        title: "Cold Coffee", 
        desc: "Iced coffee with foam art",
        price: "Rs 250",
        img1: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400",
        img2: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400"
    },
    { 
        id: 3, 
        title: "Fresh Juice", 
        desc: "Orange juice with lemon slice",
        price: "Rs 200",
        img1: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
        img2: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400"
    },
    { 
        id: 4, 
        title: "Green Tea", 
        desc: "Healthy herbal green tea cup",
        price: "Rs 150",
        img1: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400",
        img2: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400"
    }
];

// 2. Map() se 4 cards banao
const cardsHTML = cardsData.map(card => {
    return `
        <div class="card">
            <img id="img-${card.id}" src="${card.img1}" alt="${card.title}">
            <h3>${card.title}</h3>
            <p>${card.desc}</p>
            <div class="price">${card.price}</div>
            <button onclick="swapImage(${card.id}, '${card.img1}', '${card.img2}')">
                Change Image
            </button>
        </div>
    `;
}).join('');

document.getElementById('cardContainer').innerHTML = cardsHTML;
function swapImage(cardId, img1, img2) {
    const image = document.getElementById(`img-${cardId}`);
    
    if (image.src === img1) {
        image.src = img2;
    } else {
        image.src = img1;
    }
}

console.log("4 Cards loaded successfully ✅");