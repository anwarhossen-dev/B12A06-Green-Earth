// ==========================
// Plants Section with Modal & Spinner
// ==========================
const plantsContainer = document.getElementById('plantsContainer');
const categoriesList = document.getElementById("categoriesList");
const cartList = document.getElementById("cartList");
const totalSpan = document.getElementById("cartTotal");
const spinnerContainer = document.getElementById('spinnerContainer');

let cart = [];

// Spinner functions
const showSpinner = () => {
  spinnerContainer.classList.remove('hidden');
  plantsContainer.classList.add('hidden');
};
const hideSpinner = () => {
  spinnerContainer.classList.add('hidden');
  plantsContainer.classList.remove('hidden');
};

// Open Modal function
function openCategoryModal(title, price, description, imageUrl) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalPrice').textContent = `Price: ৳${price}`;
    document.getElementById('modalDescription').textContent = `Description: ${description}`;
    document.getElementById('modalImage').src = imageUrl || '';
    document.getElementById('categoryModal').showModal();
}

// Close Modal function
function closeCategoryModal() {
    document.getElementById('categoryModal').close();
}

// Fetch and display plants
const loadPlants = async () => {
  showSpinner();
  try {
    const res = await fetch('https://openapi.programming-hero.com/api/plants');
    const data = await res.json();
    displayPlants(data.data?.plants || data.plants || []);
  } catch (err) {
    console.error(err);
  } finally {
    hideSpinner();
  }
};

// Display plants
const displayPlants = (plants) => {
  plantsContainer.innerHTML = "";
  plants.forEach(plant => {
    const card = document.createElement("div");
    card.className = "card bg-base-100 shadow-sm";
    card.innerHTML = `
      <figure class="px-5 pt-5">
        <img src="${plant.image}" alt="${plant.name}" class="rounded-lg w-[350px] h-[200px]" />
      </figure>
      <div class="card-body text-left">   
        <h2 class="card-title cursor-pointer text-[#1F2937] hover:underline"
            onclick="openCategoryModal('${plant.name}', ${plant.price}, '${plant.description}', '${plant.image}')">
            ${plant.category}
        </h2>
        <p>${plant.description}</p>
        <div class="flex justify-between items-center w-full px-0">
          <span class="bg-[#DCFCE7] text-[#15803D] rounded-2xl px-2">${plant.name}</span>
          <span class="text-[#1F2937]">৳${plant.price}</span>
        </div>
        <div class="card-actions w-full mt-2 flex flex-col gap-2"> 
          <button class="btn bg-[#15803D] w-full text-white add-to-cart-btn" 
                  data-id="${plant.id}" data-name="${plant.name}" data-price="${plant.price}">
            Add to Cart
          </button>
        </div>
      </div>
    `;
    plantsContainer.appendChild(card);
  });
};

// Cart functionality
plantsContainer.addEventListener('click', (e) => {
  if (!e.target.classList.contains('add-to-cart-btn')) return;
  const { id, name, price } = e.target.dataset;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, name, price: parseFloat(price), qty: 1 });
  updateCartUI();
});

const updateCartUI = () => {
  cartList.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.className = "py-1 flex justify-between items-center bg-[#F0FDF4] p-2 mt-2";
    li.innerHTML = `
      <span>${item.name} <br> ৳ ${item.price} x ${item.qty}</span>
      <span class="text-red-500 cursor-pointer remove-item" data-index="${index}">x</span>
    `;
    cartList.appendChild(li);
  });
  totalSpan.textContent = `৳${total.toFixed(2)}`;
};

cartList.addEventListener('click', (e) => {
  if (!e.target.classList.contains('remove-item')) return;
  cart.splice(e.target.dataset.index, 1);
  updateCartUI();
});

// Categories
const loadCategories = async () => {
  try {
    const res = await fetch("https://openapi.programming-hero.com/api/categories");
    const data = await res.json();
    displayCategories(data.data || data.categories || []);
  } catch (err) {
    console.error(err);
  }
};

const displayCategories = (categories) => {
  categoriesList.innerHTML = "";
  
  // All Plants button
  const allBtn = document.createElement("li");
  //allBtn.textContent = "All Trees";
  allBtn.className = "cursor-pointer hover:text-green-600 font-bold py-1";
  allBtn.addEventListener("click", () => {
    setActiveCategory(allBtn);
    loadPlants();
  });
  categoriesList.appendChild(allBtn);

  // Category buttons
  categories.forEach(cat => {
    const li = document.createElement("li");
    li.textContent = cat.category || cat.category_name || cat.name;
    li.className = "cursor-pointer hover:text-green-600 py-1";
    li.addEventListener("click", () => {
      setActiveCategory(li);
      loadPlantsByCategory(cat.id || cat.category_id);
    });
    categoriesList.appendChild(li);
  });
};

const setActiveCategory = (activeLi) => {
  document.querySelectorAll("#categoriesList li").forEach(li => {
    li.classList.remove("bg-green-600", "text-white", "font-bold", "rounded-2xl");
  });
  activeLi.classList.add("bg-green-600", "text-white", "font-bold", "rounded-2xl");
};


const loadPlantsByCategory = async (categoryId) => {
  showSpinner();
  try {
    const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`);
    const data = await res.json();
    displayPlants(data.data?.plants || data.plants || []);
  } catch (err) {
    console.error(err);
  } finally {
    hideSpinner();
  }
};

loadPlants();
loadCategories();
