<script setup lang="ts">
import { ref, onMounted } from "vue";
import type { Iabout } from "~/constants/constants";
import { GetAboutApi } from "~/services/home";

const about = ref<Iabout[]>([]);

const highlightNav = () => {
  const sections = document.querySelectorAll("div[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  let current = "";

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    if (window.scrollY >= top - height / 3) {
      current = sec.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href")?.substring(1);
    if (href === current) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
};

const GetAbout = async () => {
  const { status, data } = await GetAboutApi();
  console.log("status", status);
  console.log("dataabout", data);
  if (status === 200) {
    about.value = data;
    // isLoading.value = false;
  } else {
    about.value = [];
    // isLoading.value = true;
  }
};

// const GetAbout = async () => {
//   const { status, data } = await GetAboutApi();
//   console.log("status:", status);
//   console.log("data:", data);
//   console.log("data is array:", Array.isArray(data));
//   // console.log("data.data is array:", Array.isArray(data?.data));
  
//   if (status === 200) {
//     about.value = Array.isArray(data) ? data : data.data ?? [];
//   } else {
//     about.value = [];
//   }
// };


onMounted(async () => {
  // await nextTick();

  window.addEventListener("scroll", highlightNav);
  highlightNav();
  GetAbout();

 
});




</script>

<template>
  <!-- <pre>{{ about }}</pre> -->
  <!-- <h1 class="headings">my name is vyshu</h1> -->

  <div class="about" id="about" v-for="data in about" :key="String(data.id)">
    <div class="data">
      <div>
        <h3 class="numbers">01.</h3>
        <h1 class="headings">{{ data.heading }}</h1>
      </div>
      <nuxt-img class="img3" :src="data.image" />
    </div>
    <div class="text">
      <p>{{ data.description.slice(0, 237) }}</p>
      <p>{{ data.description.slice(237, 600) }}</p>
      <p>{{ data.description.slice(600, 977) }}</p>
      <p>{{ data.description.slice(977, 1201) }}</p>
      <p>{{ data.description.slice(1201, 1358) }}</p>
      <p>{{ data.description.slice(1358, 1730) }}</p>
    </div>
  </div>
</template>

<style scoped>
.about {
  display: flex;
  align-items: flex-start;
  gap: 200px;
  margin: 0 80px;
  margin-top: 160px;
}
.data {
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 100px;
}
.text {
  width: 80%;
  color: #bfc1c0;
}

.text p {
  font-size: 17px;
  margin-top: 30px;
  font-family: "Roboto Flex", sans-serif;
  line-height: 1.6;
}
.img3 {
  width: 400px;
  height: 400px;
  margin-top: 10px;
}
.numbers {
  font-size: 20px;
  font-weight: 300;
  color: #666;
  font-family: "Playfair Display", serif;
}
.headings {
  font-size: 72px;
  font-weight: 400;
  margin-top: -2rem;
  font-family: "Playfair Display", serif;
  color: #dfe0e0;
}

@media (max-width: 1024px) {
  .about {
    margin: 0 40px;
    gap: 150px;
    margin-top: 250px;
  }

  .img3 {
    width: 364px;
    height: 364px;
  }
  .headings {
    font-size: 60px;
  }
}

@media (max-width: 768px) {
  .about {
    flex-direction: column;
    align-items: normal;
  }
  .data {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    position: relative;
    margin-top: 300px;
  }
  .text {
    width: 100%;
  }

  .numbers {
    font-size: 30px;
  }

  .headings {
    font-size: 50px;
  }
}

/* @media (max-width: 535px) {
  
  .img3{
        width: 264px;
    height: 264px;
    margin: 0 auto;
  }
} */

@media (max-width: 426px) {
  .text {
    font-size: 17px;
  }
  .data {
    display: flex;
    flex-direction: column;
  }
  .about {
    margin: 0 10px;
    margin-top: 9rem;
  }
  .img3 {
    width: 383px;
    height: 383px;
  }
  .text p {
    font-size: 17px;
    line-height: 1.6rem;
  }
}

@media (max-width: 376px) {
  .about {
    margin: 0 10px;
    margin-top: 9rem;
  }
  .text p {
    font-size: 16.25px;
    line-height: 1.6rem;
  }
  .img3 {
    width: 335px;
    height: 335px;
  }
}

@media (max-width: 320px) {
  .about {
    margin-top: 8rem;
  }
  .img3 {
    width: 280px;
    height: 280px;
  }
  .text p {
    font-size: 18px;
    padding-left: -2rem;
  }
}
</style>
