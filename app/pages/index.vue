<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import axios from "axios";
import { GetNavLinksApi } from "~/services/home";
import { type InavLinks } from "~/constants/constants";

const aboutRef = ref(null);
const isOpen = ref(false);
const windowlength = ref(0);
const errorMessage = ref("");
const NavLinks = ref<InavLinks[]>([]);
// const isLoading = ref(true);

const GetNavLinks = async () => {
  const { status, data } = await GetNavLinksApi();
  console.log("status", status);
  console.log("data", data);
  if (status === 200) {
    NavLinks.value = data;
    // isLoading.value = false;
  } else {
    NavLinks.value = [];
    // isLoading.value = true;
  }
};

function handleInput(value: any) {
  if (value === "scroll-to-about" && aboutRef.value) {
    aboutRef.value.scrollIntoView({ behavior: "smooth" });
  }
}

onMounted(() => {
  GetNavLinks();
});

// const navLinks = [
//   { label: "Intro", href: "#intro" },
//   { label: "About", href: "#about" },
//   { label: "Menu", href: "#menu" },
//   { label: "Gallery", href: "#gallery" },
// ];

const updateWidth = () => {
  windowlength.value = window.innerWidth;
};
function toggleButton() {
  isOpen.value = !isOpen.value;
}

onMounted(() => {
  updateWidth();
  window.addEventListener("resize", updateWidth);
});
onUnmounted(() => {
  window.removeEventListener("resize", updateWidth);
});

function scrollToSection(e: Event, href: string) {
  e.preventDefault();

  const targetId = href?.replace("#", "");
  const targetEl = document.getElementById(targetId);

  if (targetEl) {
    const offset = -80; // Adjust if you have a fixed header height
    const topPos =
      targetEl.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({
      top: topPos,
      behavior: "smooth",
    });

    toggleButton(); // Optionally close mobile menu
  }
}
</script>

<template>
  <div class="maincontainer">
    <header class="navbar">
      <div class="logo">Lounge.</div>
      <div :class="['mainn', { open: isOpen }]">
        <div class="nav-center">
          <ul v-if="NavLinks.length" class="nav-links">
            <li v-for="link in NavLinks" :key="link.id">
              <a
                :href="link.href"
                class="anchortags"
                @click="(e) => scrollToSection(e, link.href)"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
          <!-- <p v-else>No navigation links found.</p> -->
          <p v-if="errorMessage">{{ errorMessage }}</p>
        </div>
        <div class="phone">
          <Icon name="uil:phone" size="18" />
          <a href="tel:5551233456" class="call-button"> 555-123-3456 </a>
        </div>
      </div>
      <!-- <span v-if="windowlength <= 768" class="iconn" @click="toggleButton">{{
        isOpen ? "&#10005;" : "&#9776;"
      }}</span> -->
    </header>

    <Intro @on-input="handleInput" />
    <main id="about" class="about" ref="aboutRef">
      <Head>
        <title>About - LoungeCafe</title>
      </Head>
      <About />
    </main>
    <Menu />
    <Gallery />

    <Description />
    <Subscription />
    <Footer />
    <AdditionalInfo />
  </div>
</template>

<style>
html,
body {
  background-color: #0a0a0a;
}
.maincontainer {
  font-family: "Segoe UI", sans-serif;
  color: white;
  background-color: #0a0a0a;
}
li {
  list-style-type: none;
}
a.anchortags {
  font-weight: 200;
  font-family: "Roboto Flex", sans-serif;
  text-decoration: none;
  color: #666;
  font-size: 15px;
  transition: color 0.3s;
}
/* .navbar {
  padding: 10px 80px;
  background-color: #0a0a0a;
  position: sticky;
  top: 0;
  z-index: 100005;
} */

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 80px;
  background-color: #0a0a0a;
  position: sticky;
  top: 0;
  z-index: 100005;
}

.mainn {
  display: flex;
  align-items: center;
  gap: 40px;
  flex: 1;
  justify-content: space-between;
}

/* .mainn {
  display: flex;
} */
.logo {
  font-size: 30px;
  margin-left: 5%;
  font-family: "Playfair Display", serif;
}

.nav-center {
  flex: 1;
  display: flex;
  justify-content: center;
  /* align-items:center; */
}

.nav-links {
  display: flex;
  gap: 30px;
  font-family: "Roboto Flex", sans-serif;
}

.nav-links a.active {
  color: white;
  font-weight: bold;
}

.nav-links a:hover {
  color: white;
}

.call-button {
  color: white;
  text-decoration: none;
  font-size: 17px;
}

.phone:hover {
  background-color: #666;
}

.phone {
  display: flex;
  align-items: center;
  gap: 14px;
  background-color: #1a1a1a;
  padding: 15px 20px;
  border-radius: 999px;
  transition: background-color 1s;
  margin-right: 70px;
  margin-top: 1rem;
}
.iconn {
  position: absolute;
  right: 5%;
  top: 6%;
  font-size: 1.5rem;
}

@media (max-width: 768px) {
  .navbar {
    padding: 10px 40px;
  }
  .mainn {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background-color: #0a0a0a;
    z-index: 100001;
    padding: 1rem;
  }

  .mainn.open {
    display: block;
  }

  .nav-center {
    justify-content: flex-start;
    margin-top: 40px;
    margin-bottom: 40px;
  }
  .nav-links {
    flex-direction: column;
  }
  .nav-links a {
    font-size: 20px;
  }
  .phone {
    justify-content: center;
  }

  .iconn {
    position: absolute;
    right: 5%;
    top: 20%;
    font-size: 1.5rem;
  }
}

@media (max-width: 430px) {
  .mainn {
    display: none;
    flex-direction: column;
    position: fixed;
    top: 55px;
    width: 100%;
    background-color: #0a0a0a;
    z-index: 100002;
    padding: 0 1rem 1rem 1rem;
    overflow-y: auto;
  }

  .navbar {
    position: sticky;
    width: 100%;
  }
  .navbar {
    padding: 10px 20px;
  }
}

@media (max-width: 3235px) {
  .navbar {
    padding: 10px 10px;
  }
}
</style>
