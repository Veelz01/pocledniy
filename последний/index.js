let left = document.getElementById('left')
let right = document.getElementById('right')

let slides = document.querySelectorAll('.img')

let index = 0

function showSlide(i){
    slides.forEach(s => s.classList.remove("active"))
    slides[i].classList.add('active')

}

right.addEventListener('click', () =>{
    index = (index + 1) % slides.length
    showSlide(index)
})

left.addEventListener('click', ()=>{
    index = (index - 1 + slides.length) % slides.length
    showSlide(index)
})

const articles_carts  = [
    {number: '1', 
    h5_text: 'Home', 
    text: 'Everything your creator business needs collected in one easy-to-use place.'},
    
    {number: '2', 
    h5_text: 'Pay', 
    text: 'Free, fast, and professional. Modern payments for your modern business.'},
    
    {number: '3', 
    h5_text: 'Splits', 
    text: 'Compensate collaborators with three clicks. Creativity is better with aligned incentives.'},
    
    {number: '4', 
    h5_text: 'Collectives', 
    text: "Spin up joint ventures in seconds. It's multiplayer mode for your business."}

]

const articles_carts2  = [
    {number: '1', 
    h5_text: 'Never pay a fee again', 
    text: 'Send and receive for free. Keep the 2.9% and reinvest it back into your business.'},
    
    {number: '2', 
    h5_text: 'Put your 1099’s on autopilot', 
    text: 'We’ll automate your paperwork so tax time is simple, like it should be.'},
    
    {number: '3', 
    h5_text: 'Bank-to-bank in literally seconds', 
    text: 'Stir deposits money instantly into your accounts. Never wait 3-5 business days again.'},
    
    {number: '4', 
    h5_text: 'Wherever you do business', 
    text: "iMessage, Instagram, or even Discord - Pay meets you wherever you need it."}

]

const articles_carts3  = [
    {number: '1', 
    title: 'Patreon', 
    text: 'Paid today',
    price1: '$4270.05',
    price2: '45%',
    price3: '$654.10'},

    {number: '2', 
    title: 'Twitch', 
    text: 'Paid yesterday',
    price1: '$300.23',
    price2: '3%',
    price3: '$91.30'},

    {number: '3', 
    title: 'YouTube', 
    text: 'Paid on April 21',
    price1: '$3500.28',
    price2: '36%',
    price3: '$700.23'},

    {number: '4', 
    title: 'Shopify', 
    text: 'Paid on April 16',
    price1: '$1125.13',
    price2: '12%',
    price3: '$163.82'},

    {number: '5', 
    title: 'Substack', 
    text: 'Paid on April 4',
    price1: '$382.46',
    price2: '4%',
    price3: '$56.39'}
    
    
]

const article = document.getElementById('prikol')
const article2 = document.getElementById('cards')
const article3 = document.getElementById('img_boom')

article.innerHTML = articles_carts.map(
    item => `<article>
                <div class="center2">
                    <img src="resource/icons/busines (${item.number}).svg" alt="">
                    <h5>${item.h5_text}</h5>
                    <p>${item.text}</p>
                </div>
            </article>`,
).join('');



article3.innerHTML = articles_carts3.map(
    item => `<div class="img_boom">
                <div class="glav_pro">
                    <img src="resource/logos/дщпщы/logo_com (${item.number}).svg" alt="">
                    <div>
                        <h6>${item.title}</h6>
                        <p>${item.text}</p>
                    </div>
                </div>
               
                <div class="dnichi">
                    <p>${item.price1}</p>
                    <p>${item.price2}</p>
                    <p>${item.price3}</p>
                </div>
             </div>`,
).join('');