<script setup lang="ts">
import { GetCategoriesApi, GetProductsApi } from "~/services/home";
import { ref,onMounted,computed } from "vue";
import type { Icategories, Iproducts } from "~/constants/constants";

const categories = ref<Icategories[]>([]);
const products = ref<Iproducts[]>([]);
const activeTab = ref(1);


const GetCategories = async () => {
  const { status, data } = await GetCategoriesApi();
  console.log("status", status);
  console.log("categoriesdata", data);
  if (status === 200) {
    categories.value = data;
    // isLoading.value = false;
  } else {
    categories.value = [];
    // isLoading.value = true;
  }
};

const GetProducts = async () => {
  const { status, data } = await GetProductsApi();
  console.log("status", status);
  console.log("productsdata", data);
  if (status === 200) {
    products.value = data;
    // isLoading.value = false;
  } else {
    products.value = [];
    // isLoading.value = true;
  }
};

onMounted(() => {
  GetCategories();
});

onMounted(() => {
  GetProducts();
});

const handleClick = (id:any) => {
  console.log("clicked:", id);
  activeTab.value = id;
};

const filteredItems = computed(() => {
  const data = products.value.filter(
    (prod) => prod.categoryId === activeTab.value
  );
  console.log("filterDataaa", data);
  return data;
});
</script>

<template>
  <main class="menu" id="menu">
    <div>
      <h3 class="numbers">02.</h3>
      <h1 class="headings">Our Menu</h1>
      <div class="list-container">
        <div
          data-target="signature"
          v-for="data in categories"
          :key="data.id"
          @click="handleClick(data.id)"
          :class="['listss', { active: activeTab === data.id }]"
        >
          <div class="list1">
            <p>0{{ data.id }}.</p>
            <p class="listname">{{ data.name }}</p>
          </div>
          <div class="arrow-right">
            <Icon name="uil:arrow-right" size="25" />
          </div>
        </div>
      </div>
    </div>
    <div class="mainconyydy">
      <div class="menu-section" id="signature">
        <div class="signature">
          <div class="line2"></div>
          <p>
            {{
              activeTab === 1
                ? "SIGNATURE BLENDS"
                : activeTab === 2
                ? "FRESHLY BAKED PASTRIES"
                : "GOURMET TREATS"
            }}
          </p>
        </div>
        <div
          
          v-for="(item,index) in filteredItems"
          :key="item.id"
          :class="['signature-items',{newItems: (index + 1) % 2 === 0  } ]"
        >
          <div class="price">
            <p class="items">{{ item.item }}</p>
            <p>{{ item.price }}</p>
          </div>
          <p class="items-content">
            {{ item.description }}
          </p>
        </div>

      </div>
      
    </div>
  </main>
</template>

<style scoped>
.menu {
  display: flex;
  align-items: flex-start;
  gap: 250px;
  margin: 160px 80px 0;
}
.menu > div:first-child {
  width: 35%;
  position: sticky;
  top: 100px;
}

.list-container {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  margin-top: 60px;
  /* background-color: #0b0b0b; */

}

.listss {
  border-top: 1px solid #1c1b1b;
  border-bottom: 1px solid #1c1b1b;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color:#DFE0E0;
  /* flex: 1 1 calc(50% - 0.5rem);  */
  padding: 10px 30px;
  cursor: pointer;
}
.listss.active {
  background-color: #366b58;
}

/* .listss h6 {
  font-size: 5px;;
} */

.listss.active .arrow-right {
  animation: none !important;
}
.listss:not(.active):hover {
  background-color: #252424;
  transition: background-color 1s;
}

.arrow-right {
  opacity: 0;
}
.listss:hover .arrow-right {
  animation: slideRight 0.5s ease forwards;
}
@keyframes slideRight {
  from {
    transform: translateX(-20px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
.listss:hover .arrow-right {
  opacity: 1;
}
.listss.active .arrow-right {
  opacity: 1;
}

.list1 {
  display: flex;
  gap: 20px;
  font-size: 18px;
}

.list1 p {
  font-family: "Roboto Flex", sans-serif;
}

.mainconyydy {
  width: 65%;
  color: #bfc1c0;
  display: flex;
  flex-direction: column;
  gap: 40px;
}
.menu-section {
  display: flex;
  flex-direction: column;

}
.arrow-right:hover {
  opacity: 1;
}
.line2 {
  width: 15px;
  height: 1px;
  background-color: #131313;
}
.signature {
  display: flex;
  gap: 14px;
  align-items: center;
  font-family: "Roboto Flex", sans-serif;
  letter-spacing: 0.2em;
}
#signature,
#pastries,
#treats {
  width: 100%;
  position: relative;
  color: #bfc1c0;
}

.signature-items {
  /* border: 1px solid #1c1b1b; */
  padding: 5px 50px;
  /* margin-top: 25px; */
  background-color: #1c1b1b;

  font-family: "Roboto Flex", sans-serif;
}
.newItems{
      background-color: #0a0a0a;
}
.items {
  font-size: 25px;
  color:#DFE0E0;
}
.items-content {
  color: #666;
  margin-top: -1rem;
  padding-right: 60px;
}
.price {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.signature-items1 {
  padding: 5px 40px;
  font-family: "Roboto Flex", sans-serif;
}
.numbers {
  color: #666;
  font-family: "Playfair Display", serif;
}
.headings {
  font-size: 70px;
  font-weight: 400;
  margin-top: -2rem;
  font-family: "Playfair Display", serif;
  color:#DFE0E0;
}

@media (max-width: 1024px) {
  .menu {
    margin: 160px 40px 0;
    gap: 150px;
  }
  .listss {
    /* padding: 5px 50px; */
    gap: 50;
  }
  .list1 {
    font-size: 15px;
    /* gap:5px; */
  }
  .items {
    margin-right: 89px;
  }
  .items-content {
    margin-right: 50px;
  }
  .headings {
    font-size: 60px;
  }
}

@media (max-width: 768px) {
  .menu {
    flex-direction: column;
  }
  .menu > div:first-child {
    position: relative;
  }
  .list-container {
    flex-direction: row;
  }

  .listss {
    border: 1px solid rgb(49, 49, 49);
    flex: 1 1 100%;
  }
  .list1 {
    font-size: 1rem;
  }

  .menu > div:first-child {
    width: 100%;
  }

  .mainconyydy {
    width: 100%;
  }

  .headings {
    font-size: 50px;
  }
}

@media (max-width: 500px) {
  .menu {
    margin: 0 20px;
  }
  .items {
    font-size: 21px;
  }
  .items-content {
    font-size: 21;
  }
  .price {
    font-size: 17px;
  }
  .signature-items1 {
    padding: 3px 15px;
  }
  .signature-items {
    padding: 3px 15px;
  }
  .items-content {
    padding-right: 0px;
  }
  .items {
    margin-right: 20px;
  }
}
@media (max-width: 320px) {
  .menu {
    margin: 0 5px;
    margin-top: 2rem;
  }
}
</style>
