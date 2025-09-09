// // Fetch plants
// //promise -> pending , resolve (success), reject(error)


// const plantsContainer = document.getElementById('plantsContainer');

//   const loadPlants = () => {
//     fetch('https://openapi.programming-hero.com/api/plants')
//       .then((res) => res.json())
//       .then((data) => {
//         const plants = data.plants;
//         displayPlants(plants);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const displayPlants = (plants) => {
//     plantsContainer.innerHTML = ""; // Clear container before rendering
//     plants.forEach(plant => {
//       plantsContainer.innerHTML += `
//         <div class="card bg-base-100 shadow-sm">
//           <figure class="px-5 pt-5">
//             <img src="${plant.image}" alt="${plant.name}" class="rounded-xl" />
//           </figure>
//           <div class="card-body text-left">   
//             <h2 class="card-title">${plant.category}</h2>
//             <p>${plant.description}</p>
//             <div class="flex flex-row justify-between items-center w-full px-2">
//               <span class="font-semibold">${plant.name}</span>
//               <span class="text-green-600">৳${plant.price}</span>
//             </div>
//             <div class="card-actions rounded-5xl w-full "> 
//               <button class="btn bg-[#15803D] w-full text-white add-to-cart-btn" data-id="${plant.id}">
//                 Add to Cart
//               </button>
//             </div>
//           </div>
//         </div>
//       `;
//     });
//   };

//   //  Event delegation: works for all future buttons too
//   plantsContainer.addEventListener('click', (e) => {
//     if (e.target.classList.contains('add-to-cart-btn')) {
//       const plantId = e.target.dataset.id;
//       console.log("Added to cart:", plantId);
//       alert(`Plant ID ${plantId} added to cart! 🌱`);
//     }
//   });

//   loadPlants();


// const categoriesList = document.getElementById("categoriesList");

//   // Fetch categories from API
//   const loadCategories = () => {
//     fetch("https://openapi.programming-hero.com/api/categories")
//       .then((res) => res.json())
//       .then((data) => {
//         const categories = data.categories || data.data || []; 
//         displayCategories(categories);
//       })
//       .catch((err) => console.log("Error loading categories:", err));
//   };

//   // Example function for filtering plants by category
//   const loadPlantsByCategory = (categoryId) => {
//     fetch(`https://openapi.programming-hero.com/api/categories${categoryId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("Plants by category:", data);
//         // displayPlants(data.plants);  // reuse your existing display function
//       })
//       .catch((err) => console.log("Error loading plants:", err));
//   };

//   // Render categories in the sidebar
// const displayCategories = (categories) => {
//   // Clear previous list
//   categoriesList.innerHTML = "";

//   // Loop through each category
//   categories.forEach((cat) => {
//     const li = document.createElement("li");
    
//     // Set text (adjust depending on API response field)
//     li.textContent = cat.category || cat.category_name || cat.name; 
    
//     // Add some Tailwind CSS classes for hover effect
//     li.classList.add("cursor-pointer", "hover:text-green-600", "py-1");

//     // Click event → load plants for this category
//     li.addEventListener("click", () => {
//       console.log("Category clicked:", cat.id || cat.category_id);
//       loadPlantsByCategory(cat.id || cat.category_id);
//     });

//     // Append to the UL
//     categoriesList.appendChild(li);
//   });
// };


//   // Load categories on page load
//   loadCategories();



// const plantsContainer = document.getElementById('plantsContainer');
// const categoriesList = document.getElementById("categoriesList");
// const cartList = document.getElementById("cartList");
// const totalSpan = document.getElementById("cartTotal");

// let cart = [];

// // Load all plants
// const loadPlants = async () => {
//   try {
//     const res = await fetch('https://openapi.programming-hero.com/api/plants');
//     const data = await res.json();
//     const plants = data.data?.plants || data.plants || [];
//     displayPlants(plants);
//   } catch (err) {
//     console.error(err);
//   }
// };

// // Display plants
// const displayPlants = (plants) => {
//   plantsContainer.innerHTML = "";
//   plants.forEach(plant => {
//     plantsContainer.innerHTML += `
//       <div class="card bg-base-100 shadow-sm">
//         <figure class="px-5 pt-5">
//           <img src="${plant.image}" alt="${plant.name}" class="rounded-xl" />
//         </figure>
//         <div class="card-body text-left">   
//           <h2 class="card-title">${plant.category}</h2>
//           <p>${plant.description}</p>
//           <div class="flex justify-between items-center w-full px-2">
//             <span class="font-semibold">${plant.name}</span>
//             <span class="text-green-600">৳${plant.price}</span>
//           </div>
//           <div class="card-actions w-full mt-2"> 
//             <button class="btn bg-[#15803D] w-full text-white add-to-cart-btn" 
//                     data-id="${plant.id}" data-name="${plant.name}" data-price="${plant.price}">
//               Add to Cart
//             </button>
//           </div>
//         </div>
//       </div>
//     `;
//   });
// };

// // Add to Cart
// plantsContainer.addEventListener('click', (e) => {
//   if (e.target.classList.contains('add-to-cart-btn')) {
//     const plantId = e.target.dataset.id;
//     const plantName = e.target.dataset.name;
//     const plantPrice = parseFloat(e.target.dataset.price) || 0;

//     // Check if already in cart
//     const existing = cart.find(item => item.id === plantId);
//     if (existing) {
//       existing.qty += 1;
//     } else {
//       cart.push({ id: plantId, name: plantName, price: plantPrice, qty: 1 });
//     }

//     updateCartUI();
//   }
// });

// // Update Cart UI
// const updateCartUI = () => {
//   cartList.innerHTML = "";
//   let total = 0;

//   cart.forEach((item, index) => {
//     total += item.price * item.qty;

//     const li = document.createElement("li");
//     li.className = "py-1 flex justify-between items-center";
//     li.innerHTML = `
//       <span>${item.name} x ${item.qty}</span>
//       <span class="text-red-500 cursor-pointer remove-item" data-index="${index}">x</span>
//     `;
//     cartList.appendChild(li);
//   });

//   totalSpan.textContent = `৳${total.toFixed(2)}`;
// };

// // Remove item from cart
// cartList.addEventListener('click', (e) => {
//   if (e.target.classList.contains('remove-item')) {
//     const index = e.target.dataset.index;
//     cart.splice(index, 1);
//     updateCartUI();
//   }
// });

// // Load categories
// const loadCategories = async () => {
//   try {
//     const res = await fetch("https://openapi.programming-hero.com/api/categories");
//     const data = await res.json();
//     const categories = data.data || data.categories || [];
//     displayCategories(categories);
//   } catch (err) {
//     console.error("Error loading categories:", err);
//   }
// };

// // Display categories
// const displayCategories = (categories) => {
//   categoriesList.innerHTML = "";
//   categories.forEach(cat => {
//     const li = document.createElement("li");
//     li.textContent = cat.category || cat.category_name || cat.name;
//     li.className = "cursor-pointer hover:text-green-600 py-1";
//     li.addEventListener("click", () => {
//       const id = cat.id || cat.category_id;
//       loadPlantsByCategory(id);
//     });
//     categoriesList.appendChild(li);
//   });
// };

// // Load plants by category
// const loadPlantsByCategory = async (categoryId) => {
//   try {
//     const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`);
//     const data = await res.json();
//     const plants = data.data?.plants || [];
//     displayPlants(plants);
//   } catch (err) {
//     console.error("Error loading plants:", err);
//   }
// };

// // Initialize
// loadPlants();
// loadCategories();



  
const plantsContainer = document.getElementById('plantsContainer');
const categoriesList = document.getElementById("categoriesList");
const cartList = document.getElementById("cartList");
const totalSpan = document.getElementById("cartTotal");

let cart = [];

// Load all plants
const loadPlants = async () => {
  try {
    const res = await fetch('https://openapi.programming-hero.com/api/plants');
    const data = await res.json();
    const plants = data.data?.plants || data.plants || [];
    displayPlants(plants);
  } catch (err) {
    console.error(err);
  }
};

// Display plants
const displayPlants = (plants) => {
  plantsContainer.innerHTML = "";
  plants.forEach(plant => {
    plantsContainer.innerHTML += `
      <div class="card bg-base-100 shadow-sm">
        <figure class="px-5 pt-5">
          <img src="${plant.image}" alt="${plant.name}" class="rounded-lg w-[700px]" />
        </figure>
        <div class="card-body text-left">   
          <h2 class="card-title">${plant.category}</h2>
          <p>${plant.description}</p>
          <div class="flex justify-between items-center w-full px-2">
            <span class="font-semibold">${plant.name}</span>
            <span class="text-green-600">৳${plant.price}</span>
          </div>
          <div class="card-actions w-full mt-2"> 
            <button class="btn bg-[#15803D] w-full text-white add-to-cart-btn" 
                    data-id="${plant.id}" data-name="${plant.name}" data-price="${plant.price}">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });
};

// Add to Cart
plantsContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-to-cart-btn')) {
    const plantId = e.target.dataset.id;
    const plantName = e.target.dataset.name;
    const plantPrice = parseFloat(e.target.dataset.price) || 0;

    // Check if already in cart
    const existing = cart.find(item => item.id === plantId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: plantId, name: plantName, price: plantPrice, qty: 1 });
    }

    updateCartUI();
  }
});

// Update Cart UI
const updateCartUI = () => {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.className = "py-1 flex justify-between items-center bg-[#F0FDF4] p-10 mt-2";
    li.innerHTML = `
      <span>${item.name} x ${item.qty}</span>
      <span class="text-red-500 cursor-pointer remove-item" data-index="${index}">x</span>
    `;
    cartList.appendChild(li);
  });

  totalSpan.textContent = `৳${total.toFixed(2)}`;
};

// Remove item from cart
cartList.addEventListener('click', (e) => {
  if (e.target.classList.contains('remove-item')) {
    const index = e.target.dataset.index;
    cart.splice(index, 1);
    updateCartUI();
  }
});

// Load categories
const loadCategories = async () => {
  try {
    const res = await fetch("https://openapi.programming-hero.com/api/categories");
    const data = await res.json();
    const categories = data.data || data.categories || [];
    displayCategories(categories);
  } catch (err) {
    console.error("Error loading categories:", err);
  }
};

// Display categories
const displayCategories = (categories) => {
  categoriesList.innerHTML = "";
  categories.forEach(cat => {
    const li = document.createElement("li");
    li.textContent = cat.category || cat.category_name || cat.name;
    li.className = "cursor-pointer hover:text-green-600 py-1";
    li.addEventListener("click", () => {
      const id = cat.id || cat.category_id;
      loadPlantsByCategory(id);
    });
    categoriesList.appendChild(li);
  });
};

// Load plants by category
const loadPlantsByCategory = async (categoryId) => {
  try {
    const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`);
    const data = await res.json();
    const plants = data.data?.plants || [];
    displayPlants(plants);
  } catch (err) {
    console.error("Error loading plants:", err);
  }
};

// Initialize
loadPlants();
loadCategories();

