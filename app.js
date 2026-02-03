// ======== بيانات المستخدمين والسلة ========
let users = JSON.parse(localStorage.getItem("users")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let productsList = JSON.parse(localStorage.getItem("products")) || []; // فاضي في البداية

// ======== عرض المنتجات على index.html ========
let productsDiv = document.getElementById("products");
if(productsDiv){
  productsDiv.innerHTML="";
  productsList.forEach(p=>{
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} جنيه</p>
        <button onclick="addToCart(${p.id})">🛒 أضف للسلة</button>
      </div>
    `;
  });
}

// ======== المنتجات المقترحة ========
let recommendations = document.getElementById("recommendations");
if(recommendations){
  recommendations.innerHTML="";
  productsList.slice(0,2).forEach(p=>{
    recommendations.innerHTML += `<p>${p.name} - ${p.price} جنيه</p>`;
  });
}

// ======== إضافة للسلة ========
function addToCart(id){
  let product = productsList.find(p=>p.id===id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(product.name + " تمت إضافته للسلة ✅");
}

// ======== تسجيل دخول محلي ========
function register(){
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  if(!email || !password){ alert("ادخل الايميل وكلمة المرور"); return; }
  users.push({email,password});
  localStorage.setItem("users",JSON.stringify(users));
  alert("تم إنشاء الحساب ✅");
  location.href="index.html";
}

function login(){
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let user = users.find(u=>u.email===email && u.password===password);
  if(user){ location.href="index.html"; }
  else{ alert("الإيميل أو كلمة المرور غير صحيحة ❌"); }
}

// ======== لوحة Admin ========
function addProduct(){
  let name = document.getElementById("name").value;
  let price = parseFloat(document.getElementById("price").value);
  let image = document.getElementById("image").value || "https://via.placeholder.com/200";
  if(!name || !price){ alert("ادخل اسم المنتج والسعر"); return; }
  let id = productsList.length? productsList[productsList.length-1].id+1 : 1;
  productsList.push({id,name,price,image});
  localStorage.setItem("products",JSON.stringify(productsList));
  alert(name + " تم إضافته ✅");
  document.getElementById("name").value="";
  document.getElementById("price").value="";
  document.getElementById("image").value="";

  // تحديث صفحة index.html إذا مفتوحة
  if(productsDiv){
    productsDiv.innerHTML = "";
    productsList.forEach(p=>{
      productsDiv.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} جنيه</p>
        <button onclick="addToCart(${p.id})">🛒 أضف للسلة</button>
      </div>
      `;
    });
  }

  // تحديث التوصيات
  if(recommendations){
    recommendations.innerHTML="";
    productsList.slice(0,2).forEach(p=>{
      recommendations.innerHTML += `<p>${p.name} - ${p.price} جنيه</p>`;
    });
  }
}

// ======== سلة الشراء ========
let itemsDiv = document.getElementById("items");
if(itemsDiv){
  let total = 0;
  itemsDiv.innerHTML="";
  cart.forEach(p=>{
    itemsDiv.innerHTML += `<p>${p.name} - ${p.price} جنيه</p>`;
    total += p.price;
  });
  document.getElementById("total").innerText = "الإجمالي: "+total+" جنيه";
}

function checkout(){
  if(cart.length===0){ alert("السلة فارغة ❌"); return; }
  alert("تم الدفع بنجاح ✅");
  cart = [];
  localStorage.setItem("cart",JSON.stringify(cart));
  location.reload();
}

// ======== بحث عن المنتجات ========
function searchProducts(){
  let term = document.getElementById("search").value.toLowerCase();
  let filtered = productsList.filter(p=>p.name.toLowerCase().includes(term));
  if(productsDiv){
    productsDiv.innerHTML="";
    filtered.forEach(p=>{
      productsDiv.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} جنيه</p>
        <button onclick="addToCart(${p.id})">🛒 أضف للسلة</button>
      </div>
      `;
    });
  }
}