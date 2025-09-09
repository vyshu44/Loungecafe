<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { type Iclients } from "~/constants/constants";
import { GetClientsApi } from "~/services/home";

const description = ref<Iclients[]>([]);

const startIndex = ref(0);
const itemsPerSlide = ref(3);

const visibleClients = computed(() =>
  description.value.slice(
    startIndex.value,
    startIndex.value + itemsPerSlide.value
  )
);

// const totalDots = computed(() => {
//   const totalItems = clientsData.length;
//   const totalSlides = Math.max(Math.ceil(totalItems / itemsPerSlide.value), 1);
//   return totalSlides;
// });

const totalDots = computed(() => {
  return Math.max(description.value.length - itemsPerSlide.value + 1, 1);
});

function updateItemsPerSlide() {
  if (window.innerWidth <= 786) {
    itemsPerSlide.value = 1;
  } else if (window.innerWidth <= 1024) {
    itemsPerSlide.value = 2;
  } else {
    itemsPerSlide.value = 3;
  }
}

// function setSlide(index) {
//   if (index >= 0 && index <= clientsData.length - itemsPerSlide.value) {
//     startIndex.value = index;
//   }
// }

function setSlide(index: number) {
  const maxIndex = description.value.length - itemsPerSlide.value;
  if (index >= 0 && index <= maxIndex) {
    startIndex.value = index;
  }
}

onMounted(() => {
  // Run once at mount
  window.addEventListener("resize", updateItemsPerSlide);
  updateItemsPerSlide();
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateItemsPerSlide);
});

const GetDescription = async () => {
  const { status, data } = await GetClientsApi();
  console.log("status", status);
  console.log("descriptiondata", data);
  if (status === 200) {
    description.value = data;
    // isLoading.value = false;
  } else {
    description.value = [];
    // isLoading.value = true;
  }
};

onMounted(() => {
  GetDescription();
});
</script>

<template>
  <main>
    <p class="description">What Our Clients Say</p>
    <div class="list-of-clients">
      <div v-for="client in visibleClients" :key="client.id">
        <div class="line3"></div>
        <div class="clients">
          <div class="round">
            <nuxt-img class="client1" :src="client.image" />
          </div>
          <div>
            <p>{{ client.name }}</p>
            <p class="address">{{ client.address }}</p>
          </div>
        </div>
        <p class="client-data">
          {{ client.description }}
        </p>
      </div>
    </div>

    <div class="dots">
      <div
        v-for="i in totalDots"
        :key="i"
        class="dot"
        :class="{ activedot: i - 1 === startIndex }"
        @click="setSlide(i - 1)"
      ></div>
      {{ console.log(totalDots) }}
    </div>
  </main>
</template>

<style scoped>
.description {
  margin-top: 150px;
  text-align: center;
  font-size: 40px;
  font-family: "Playfair Display", serif;
  color:#DFE0E0;
}

.line3 {
  height: 1px;
  background-color: #131313;
}
.clients {
  display: flex;
  gap: 20px;
  align-items: center;
  margin-top: 30px;
}
.list-of-clients {
  display: flex;
  margin: 0 80px;
  margin-top: 50px;
  gap: 30px;
  font-family: "Roboto Flex", sans-serif;
  color:#DFE0E0;
}
.client1,
.client2,
.client3,
.client4 {
  border-radius: 50%;
  width: 70px;
  height: 70px;
}
.round {
  display: flex;
  border: 6px solid #212020;
  border-radius: 50%;
  align-items: center;
}
.lines {
  margin: 0 80px;
  height: 1px;
  background-color: #131313;
}
.client-data {
  margin-top: 40px;
  line-height: 30px;
  font-size: 18px;
  color: #b5b4b4;
  

}
.address {
  color: #666;
  margin-top: -0.5rem;
  font-size: 14px;
}
.address-info {
  margin-top: -1rem;
}
.dot {
  width: 6px;
  height: 6px;
  background-color: gray;
  border-radius: 50%;
  margin-top: 50px;
  margin-bottom: 100px;
  cursor: pointer;
}
.activedot {
  background-color: white;
}

.dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  color: #666;
}
.dot.active {
  background-color: black;
}

@media (max-width: 426px) {
  .list-of-clients {
    margin: 0 10px;
    text-align: center;
  }
  .clients {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: 15px;
  }
  p.client-data {
    font-size: 18px;
  }
  .description {
    font-size: 30px;
    margin-bottom: 80px;
  }
}

@media (max-width: 376px) {
  .lines {
    margin: 0 90px;
  }
}
@media (max-width: 320px) {
}
</style>
