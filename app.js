const menu = [
  {id:1,name:"Classic Burger",desc:"Juicy patty · fresh lettuce",price:149,emoji:"🍔"},
  {id:2,name:"Margherita Pizza",desc:"Cheese · tomato · basil",price:229,emoji:"🍕"},
  {id:3,name:"Masala Dosa",desc:"Crispy dosa · chutneys",price:89,emoji:"🥞"},
  {id:4,name:"Veg Fried Rice",desc:"Wok tossed · flavourful",price:129,emoji:"🍚"}
];
const cart = [];
const foodGrid = document.querySelector("#foodGrid");
const cartCount = document.querySelector("#cartCount");
const dialog = document.querySelector("#cartDialog");
const toast = document.querySelector("#toast");

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),1800);
}
function renderMenu(){
  foodGrid.innerHTML = menu.map(item => `
    <article class="food-card">
      <div class="food-image">${item.emoji}</div>
      <div class="food-info"><h3>${item.name}</h3><p>${item.desc}</p>
        <div class="food-bottom"><span>₹${item.price}</span><button class="add" data-add="${item.id}">+ Add</button></div>
      </div>
    </article>`).join("");
}
function renderCart(){
  cartCount.textContent = cart.reduce((sum,item)=>sum+item.qty,0);
  const items = document.querySelector("#cartItems");
  items.innerHTML = cart.length ? cart.map(item=>`<div class="cart-row"><span>${item.name} × ${item.qty}</span><b>₹${item.price*item.qty}</b></div>`).join("") : '<p class="muted">Your cart is empty. Add a dish to get started.</p>';
  document.querySelector("#cartTotal").textContent = "₹"+cart.reduce((sum,item)=>sum+item.price*item.qty,0);
}
foodGrid.addEventListener("click",event=>{
  const button = event.target.closest("[data-add]");
  if(!button)return;
  const item = menu.find(product=>product.id===Number(button.dataset.add));
  const existing = cart.find(product=>product.id===item.id);
  if(existing)existing.qty++; else cart.push({...item,qty:1});
  renderCart(); showToast(item.name+" added to cart");
});
document.querySelector("#cartButton").addEventListener("click",()=>{renderCart();dialog.showModal();});
document.querySelector("#closeCart").addEventListener("click",()=>dialog.close());
document.querySelector("#demoCheckout").addEventListener("click",()=>showToast("Demo only — no order or payment was placed."));
document.querySelector("#rideForm").addEventListener("submit",event=>{
  event.preventDefault();
  const pickup=document.querySelector("#pickup").value.trim();
  const drop=document.querySelector("#drop").value.trim();
  document.querySelector("#rideResult").textContent=`Ride preview: ${pickup} → ${drop}. This is a demo; no rider is booked.`;
});
renderMenu(); renderCart();
