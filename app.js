const WHATSAPP_NUMBER = "919876543210"; // Replace with the store number, country code + number, digits only.
let products = [], cart = [], activeProduct = null, activeCategory = "All";
const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n).toLocaleString("en-IN");
async function loadProducts(){
 try { const res = await fetch("products.json"); if(!res.ok) throw new Error("Could not load products"); products = await res.json(); renderProducts(); }
 catch(e){ $("products").innerHTML = '<p class="empty-state">Products could not load. Run this site using a local web server or publish it online.</p>'; }
}
function renderProducts(){
 const query = $("search").value.trim().toLowerCase();
 const shown = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(query));
 $("productTotal").textContent = `${shown.length} ITEMS`;
 $("products").innerHTML = shown.length ? shown.map(p=>`<article class="product-card"><div class="product-image-wrap"><img class="product-photo" src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" loading="lazy">${p.available?"":'<span class="sold-tag">SOLD OUT</span>'}</div><div class="product-meta"><div><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.category)}</p></div><span class="price">${money(p.price)}</span></div><button class="view-button" data-view="${escapeAttr(p.id)}">${p.available?"View product":"Currently unavailable"}</button></article>`).join("") : '<p class="empty-state">No products found. Try another search.</p>';
 document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>openProduct(b.dataset.view)));
}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s=""){return escapeHTML(s);}
function openProduct(id){
 const p=products.find(x=>x.id===id); if(!p||!p.available)return; activeProduct=p;
 $("modalImage").src=p.image; $("modalImage").alt=p.name; $("modalCategory").textContent=p.category; $("modalName").textContent=p.name; $("modalPrice").textContent=money(p.price); $("modalDescription").textContent=p.description||"";
 $("modalSize").innerHTML=(p.sizes||["One size"]).map(x=>`<option>${escapeHTML(x)}</option>`).join("");
 $("modalColor").innerHTML=(p.colors||["Default"]).map(x=>`<option>${escapeHTML(x)}</option>`).join("");
 $("modalQty").value=1; $("modalBackdrop").classList.add("show");
}
function addToCart(){
 if(!activeProduct)return; const qty=Math.max(1,Math.min(20,Number($("modalQty").value)||1));
 const size=$("modalSize").value,color=$("modalColor").value;
 const key=[activeProduct.id,size,color].join("|"); const existing=cart.find(x=>x.key===key);
 if(existing)existing.qty+=qty;else cart.push({key,id:activeProduct.id,name:activeProduct.name,price:Number(activeProduct.price),image:activeProduct.image,size,color,qty});
 $("modalBackdrop").classList.remove("show");renderCart();
}
function renderCart(){
 $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 $("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><img src="${escapeAttr(x.image)}" alt=""><div><strong>${escapeHTML(x.name)}</strong><p>Size: ${escapeHTML(x.size)} · ${escapeHTML(x.color)}<br>Qty: ${x.qty}</p><button class="remove-item" data-remove="${escapeAttr(x.key)}">Remove</button></div><strong>${money(x.price*x.qty)}</strong></div>`).join(""):'<p class="empty-state">Your bag is empty.</p>';
 $("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
 document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(x=>x.key!==b.dataset.remove);renderCart();}));
}
function checkout(){
 if(!cart.length){alert("Your bag is empty.");return;}
 if(!/^\d{10,15}$/.test(WHATSAPP_NUMBER)){alert("Store WhatsApp number is not configured. Update WHATSAPP_NUMBER in app.js.");return;}
 const lines=cart.map(x=>`• ${x.name} | Size: ${x.size} | Colour: ${x.color} | Qty: ${x.qty} | ${money(x.price*x.qty)}`);
 const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
 const msg=`Hello! I would like to place an order:\n\n${lines.join("\n")}\n\nTotal: ${money(total)}\n\nPlease confirm availability and delivery details.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
}
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("search").addEventListener("input",renderProducts);$("addToBag").addEventListener("click",addToCart);$("checkout").addEventListener("click",checkout);
$("cartOpen").addEventListener("click",()=>{$("cartDrawer").classList.add("open");$("overlay").classList.add("show");});
function closeCart(){$("cartDrawer").classList.remove("open");$("overlay").classList.remove("show");}
$("cartClose").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
$("modalClose").addEventListener("click",()=>$("modalBackdrop").classList.remove("show"));
$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))$("modalBackdrop").classList.remove("show");});
$("year").textContent=new Date().getFullYear();loadProducts();renderCart();