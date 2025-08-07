<script setup>
import { onMounted } from "vue";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

onMounted(() => {
  if (process.client) {
    const sections = document.querySelectorAll("main[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    const highlightNav = () => {
      let current = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const h = sec.offsetHeight;
        if (window.scrollY >= top - h / 3) {
          current = sec.id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${current}`
        );
      });
    };

    window.addEventListener("scroll", highlightNav);
    highlightNav();
  }

  const menuItems = document.querySelectorAll(".listss");
  const sections = document.querySelectorAll(".mainconyydy .menu-section");

  sections.forEach((section, index) => {
    section.style.display = index === 0 ? "block" : "none";
  });

  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      const targetId = item.getAttribute("data-target");

      sections.forEach((section) => {
        section.style.display = "none";
      });

      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.style.display = "block";
      }

      menuItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    });
  });
});

import { ref } from "vue";

const about = ref(null);

function scrollToAbout() {
  if (about.value) {
    about.value.scrollIntoView({ behavior: "smooth" });
  }
}

const images = [
  "https://themewagon.github.io/Lounge/images/gallery/gallery-01@2x.jpg",
  "https://themewagon.github.io/Lounge/images/gallery/gallery-02@2x.jpg",
  "https://themewagon.github.io/Lounge/images/gallery/gallery-03@2x.jpg",
  "https://themewagon.github.io/Lounge/images/gallery/gallery-04@2x.jpg",
  "https://themewagon.github.io/Lounge/images/gallery/gallery-05@2x.jpg",
  "https://themewagon.github.io/Lounge/images/gallery/gallery-06@2x.jpg",
  "https://themewagon.github.io/Lounge/images/gallery/gallery-07@2x.jpg",
  "https://themewagon.github.io/Lounge/images/gallery/gallery-08@2x.jpg",
];

const currentIndex = ref(0);
const isModalOpen = ref(false);
const transitionName = ref("slide-left");

function openModal(index) {
  currentIndex.value = index;
  isModalOpen.value = true;

  transitionName.value = "slide-left";
}
function closeModal() {
  isModalOpen.value = false;
}

function nextImage() {
  if (currentIndex.value < images.length - 1) {
    transitionName.value = "slide-left";
    currentIndex.value++;
  }
}

function prevImage() {
  if (currentIndex.value > 0) {
    transitionName.value = "slide-right";
    currentIndex.value--;
  }
}

const clientsData = [
  {
    name: "John Rockefeller",
    address: "Cleveland, Ohio",
    image: "https://themewagon.github.io/Lounge/images/avatars/user-02.jpg",
    testimonial: `Molestiae incidunt consequatur quis ipsa autem nam sit enim magni.
            Voluptas tempore rem. Explicabo a quaerat sint autem dolore ducimus
            ut consequatur neque. Nisi dolores quaerat fuga rem nihil nostrum.
            Laudantium quia consequatur molestias.`,
  },
  {
    name: "Andrew Carnegie",
    address: "Pittsburgh, Pennsylvania",
    image: "https://themewagon.github.io/Lounge/images/avatars/user-03.jpg",
    testimonial: `Excepturi nam cupiditate culpa doloremque deleniti repellat. Veniam
            quos repellat voluptas animi adipisci. Nisi eaque consequatur.
            Voluptatem dignissimos ut ducimus accusantium perspiciatis. Quasi
            voluptas eius distinctio. Atque eos maxime.`,
  },
  {
    name: "John Morgan",
    address: "New York City",
    image: "https://themewagon.github.io/Lounge/images/avatars/user-01.jpg",
    testimonial: `Repellat dignissimos libero. Qui sed at corrupti expedita voluptas
            odit. Nihil ea quia nesciunt. Ducimus aut sed ipsam. Autem eaque
            officia cum exercitationem sunt voluptatum accusamus. Quasi voluptas
            eius distinctio. Voluptatem dignissimos ut.`,
  },
  {
    name: "Henry Ford",
    address: "Dearborn, Michigan",
    image: "https://themewagon.github.io/Lounge/images/avatars/user-06.jpg",
    testimonial: ` Nunc interdum lacus sit amet orci. Vestibulum dapibus nunc ac augue.
            Fusce vel dui. In ac felis quis tortor malesuada pretium. Curabitur
            vestibulum aliquam leo. Qui sed at corrupti expedita voluptas odit.
            Nihil ea quia nesciunt. Ducimus aut sed ipsam.`,
  },
];

const startIndex = ref(0);
const itemsPerSlide = 3;

const visibleClients = computed(() =>
  clientsData.slice(startIndex.value, startIndex.value + itemsPerSlide)
);

const totalDots = Math.max(clientsData.length - itemsPerSlide + 1, 1);

function setSlide(index) {
  if (index >= 0 && index <= clientsData.length - itemsPerSlide) {
    startIndex.value = index;
  }
}

const email = ref("");
const message = ref("");

const handleSubscribe = () => {
  if (!email.value) {
    message.value = "Please enter an email address";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    message.value = "Please enter a valid email address";
  } else {
    message.value =
      "Almost finished... We need to confirm your email address. To complete the subscription process, please click the link in the email we just sent you.";
    email.value = "";
  }
};

function onInput(event) {
  email.value = event.target.value;
  message.value = "";
}

const aboutRef = ref(null)
const textRef = ref(null)

// onMounted(() => {
//   if (!aboutRef.value || !textRef.value) return

//   aboutRef.value.addEventListener('wheel', (e) => {
//     e.preventDefault()
//     textRef.value.scrollTop += e.deltaY
//   }, { passive: false }) // passive: false to allow preventDefault
// })

</script>

<template>
  <div class="maincontainer">
    <header class="navbar">
      <div class="logo">Lounge.</div>
      <div class="nav-center">
        <nav class="nav-links">
          <a href="#intro">Intro</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
        </nav>
      </div>
      <div class="phone">
        <Icon name="uil:phone" size="18" />
        <a href="tel:5551233456" class="call-button"> 555-123-3456 </a>
      </div>
    </header>

    <main id="intro">
      <div class="firstpart">
        <div>
          <div class="space">
            <div class="line"></div>
            <p>Welcome to</p>
          </div>
          <h1 class="big">Lounge Cafe</h1>
        </div>
        <div class="firstcontent">
          <div class="scroll-text-circle">
            <div>
              <Icon
                name="uil:arrow-down"
                size="40"
                class="center-icon"
                @click="scrollToAbout"
              />
            </div>
            <svg viewBox="0 0 200 200" class="rotating-text">
              <defs>
                <path
                  id="circlePath"
                  d="M 100, 100
             m -75, 0
             a 75,75 0 1,1 10,30
             a 75,75 0 1,1 -150,0"
                />
              </defs>
              <text fill="#888" font-size="13" letter-spacing="3">
                <textPath href="#circlePath">
                  SCROLL DOWN &nbsp; &nbsp; SCROLL DOWN &nbsp; &nbsp;SCROLL DOWN
                  &nbsp; &nbsp;
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div class="secondpart">
        <nuxt-img
          class="img1"
          src="https://themewagon.github.io/Lounge/images/intro-pic-primary@2x.jpg"
        />
      </div>
      <div class="thirdpart">
        <nuxt-img
          class="img2"
          src="https://themewagon.github.io/Lounge/images/intro-pic-secondary@2x.jpg"
        />
        <div class="firstLine"></div>
        <p class="paragraph">
          Savor moments of bliss with every sip, as our expertly crafted coffees
          and delectable pastries embrace your senses.
        </p>
        <div class="tags">
          <a href="">FB</a>
          <a href="">IG</a>
          <a href="">PI</a>
          <a href="">X</a>
        </div>
      </div>
    </main>

    <main class="about" id="about" ref="about">
      <div class="data">
        <h3 class="numbers">01.</h3>
        <h1 class="headings">Our Story</h1>
        <nuxt-img
          class="img3"
          src="https://themewagon.github.io/Lounge/images/about-pic-primary@2x.jpg"
        />
      </div>
      <div class="text">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi earum,
          ut consequuntur pariatur fugiat aliquam voluptatem officia blanditiis
          ipsa laboriosam ad velit voluptate nisi saepe quisquam minima culpa
          eaque amet.
        </p>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem vero
          sit neque sequi eius illum at porro aperiam. Iusto reiciendis
          reprehenderit ipsa molestias sit eaque velit, veritatis quod, cum
          exercitationem doloribus eos cumque, ipsam voluptate! Nam doloribus
          quibusdam eos ipsum optio animi ea ex. Atque neque nesciunt numquam
          fugiat inventore!
        </p>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem vero
          sit neque sequi eius illum at porro aperiam. Iusto reiciendis
          reprehenderit ipsa molestias sit eaque velit, veritatis quod, cum
          exercitationem doloribus eos cumque, ipsam voluptate! Nam doloribus
          quibusdam eos ipsum optio animi ea ex. Atque neque nesciunt numquam
          fugiat inventore!
        </p>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem vero
          sit neque sequi eius illum at porro aperiam. Iusto reiciendis
          reprehenderit ipsa molestias sit eaque velit, veritatis quod, cum
          exercitationem doloribus.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore qui
          quod consequuntur iure. Assumenda, magnam quis ut libero impedit
          porro?
        </p>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem vero
          sit neque sequi eius illum at porro aperiam. Iusto reiciendis
          reprehenderit ipsa molestias sit eaque velit, veritatis quod, cum
          exercitationem doloribus eos cumque, ipsam voluptate! Nam doloribus
          quibusdam eos ipsum optio animi ea ex. Atque neque nesciunt numquam
          fugiat inventore!
        </p>
      </div>
    </main>

    <main class="menu" id="menu">
      <div>
        <h3 class="numbers">02.</h3>
        <h1 class="headings">Our Menu</h1>
        <div class="list-container">
          <div class="listss active" data-target="signature">
            <div class="list1">
              <p>01.</p>
              <p>Signature Blends</p>
            </div>
            <div class="arrow-right">
              <Icon name="uil:arrow-right" size="25" />
            </div>
          </div>
          <div class="listss" data-target="pastries">
            <div class="list1">
              <p>02.</p>
              <p>Freshly Baked Pastries</p>
            </div>
            <div class="arrow-right">
              <Icon name="uil:arrow-right" size="25" />
            </div>
          </div>
          <div class="listss" data-target="treats">
            <div class="list1">
              <p>03.</p>
              <p>Gourmet Treats</p>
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
            <p>SIGNATURE BLENDS</p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">Lounge Elegance Espresso</p>
              <p>$3.50</p>
            </div>
            <p class="items-content">
              Rich and full-bodied, our signature espresso blend with notes of
              dark chocolate and toasted nuts.
            </p>
          </div>
          <div class="signature-items1">
            <div class="price">
              <p class="items">Velvet Mocha Delight</p>
              <p>$4.25</p>
            </div>
            <p class="items-content">
              Silky mocha infused with a hint of vanilla, crowned with velvety
              whipped cream.
            </p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">Caramel Macchiato Symphony</p>
              <p>$4.00</p>
            </div>
            <p class="items-content">
              A harmonious blend of espresso, steamed milk, and caramel drizzle.
            </p>
          </div>
          <div class="signature-items1">
            <div class="price">
              <p class="items">Hazelnut Heaven Latte</p>
              <p>$4.50</p>
            </div>
            <p class="items-content">
              Creamy latte with the nutty goodness of hazelnut syrup.
            </p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">French Vanilla Cappuccino</p>
              <p>$4.25</p>
            </div>
            <p class="items-content">
              Classic cappuccino with a touch of French vanilla sweetness.
            </p>
          </div>
        </div>
        <div class="menu-section" id="pastries">
          <div class="signature">
            <div class="line2"></div>
            <p>FRESHLY BAKED PASTRIES</p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">Buttery Croissants</p>
              <p>$2.50</p>
            </div>
            <p class="items-content">
              Flaky and buttery croissants baked to perfection.
            </p>
          </div>
          <div class="signature-items1">
            <div class="price">
              <p class="items">Flaky Almond Danishes</p>
              <p>$3.00</p>
            </div>
            <p class="items-content">
              Delicate pastries filled with almond paste and sliced almonds.
            </p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">Blueberry Streusel Muffins</p>
              <p>$2.75</p>
            </div>
            <p class="items-content">
              Moist muffins bursting with blueberries and a crumbly streusel
              top.
            </p>
          </div>
          <div class="signature-items1">
            <div class="price">
              <p class="items">Chocolate-Filled Scones</p>
              <p>$3.25</p>
            </div>
            <p class="items-content">
              Tender scones with a surprise chocolate center.
            </p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">Raspberry Cream Cheese Danish</p>
              <p>$3.25</p>
            </div>
            <p class="items-content">
              Sweet and tangy raspberry filling in a cream cheese danish.
            </p>
          </div>
        </div>
        <div class="menu-section" id="treats">
          <div class="signature">
            <div class="line2"></div>
            <p>GOURMET TREATS</p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">Artisanal Dark Chocolate Truffles</p>
              <p>$2.75</p>
            </div>
            <p class="items-content">
              Luxurious dark chocolate truffles dusted with cocoa powder.
            </p>
          </div>
          <div class="signature-items1">
            <div class="price">
              <p class="items">Handcrafted Praline Bonbons</p>
              <p>$3.00</p>
            </div>
            <p class="items-content">
              Praline-filled bonbons topped with a caramelized nut.
            </p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">Pistachio and Sea Salt Toffee</p>
              <p>$4.00</p>
            </div>
            <p class="items-content">
              Crunchy toffee coated in pistachios and sea salt.
            </p>
          </div>
          <div class="signature-items1">
            <div class="price">
              <p class="items">Raspberry White Chocolate Bark</p>
              <p>$3.50</p>
            </div>
            <p class="items-content">
              Creamy white chocolate with swirls of raspberry and a sprinkle of
              almonds.
            </p>
          </div>
          <div class="signature-items">
            <div class="price">
              <p class="items">Salted Caramel Brownie Bites</p>
              <p>$2.50</p>
            </div>
            <p class="items-content">
              Fudgy brownie bites with a caramel drizzle and a touch of sea
              salt.
            </p>
          </div>
        </div>
      </div>
    </main>
    <main class="gallery" id="gallery">
      <h3 class="numbers">03.</h3>
      <h1 class="headings">Gallery</h1>
      <div class="gallery-images" id="gallery-images">
        <div
          class="image-wrapper"
          v-for="(img, index) in images"
          :key="index"
          @click="openModal(index)"
        >
          <NuxtImg class="coffee-images" :src="img" />
          <button class="plus-icon">+</button>
        </div>
        <div v-if="isModalOpen" class="lightbox">
          <button class="close-button" @click="closeModal">×</button>
          <button
            class="arrow left"
            @click="prevImage"
            :disabled="currentIndex === 0"
            :class="{ disabled: currentIndex === 0 }"
          >
            ←
          </button>
          <div class="image-container">
            <Transition :name="transitionName" mode="out-in">
              <img
                :key="images[currentIndex]"
                :src="images[currentIndex]"
                class="preview-image"
              />
            </Transition>
          </div>
          <!-- <img :src="images[currentIndex]" class="preview-image" /> -->
          <button
            class="arrow right"
            @click="nextImage"
            :disabled="currentIndex === images.length - 1"
            :class="{ disabled: currentIndex === images.length - 1 }"
          >
            →
          </button>
        </div>
      </div>
    </main>
    <main>
      <p class="description">What Our Clients Say</p>
      <div class="list-of-clients">
        <div v-for="(client, index) in visibleClients" :key="index">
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
            {{ client.testimonial }}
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
      </div>
    </main>

    <main class="subscriptionContainer">
      <div class="horizontal-line"></div>
      <div class="subscription">
        <div>
          <p>Subscribe to our mailing list for</p>
          <p>updates, news, and exclusive offers.</p>
        </div>
        <div class="email">
          <input
            type="text"
            placeholder="your email address"
            :value="email"
            @input="onInput"
            class="email-section"
          />
          <button class="subscribe-section" @click="handleSubscribe">
            Subscribe
          </button>
        </div>
        <p v-if="message" class="message">{{ message }}</p>
      </div>
    </main>

    <main class="footer">
      <div class="details">
        <div class="logoName">
          <div>
            <p>Lounge.</p>
          </div>
          <div class="apps">
            <Icon name="uil:facebook-f" size="20" />
            <Icon name="uil:telegram-alt" size="20" />
            <Icon name="uil:instagram" size="20" />
            <Icon name="fa6-brands:whatsapp" size="20" />
          </div>
        </div>
        <div class="location">
          <p>LOCATION</p>
          <div class="info">
            <p>456 Elm Street, Los Angeles</p>
            <p>CA 90001</p>
          </div>
        </div>
        <div class="contacts">
          <p>CONTACTS</p>
          <div class="info">
            <p>contact@lounge.com</p>
            <p>(213) 555-123-3456</p>
          </div>
        </div>
        <div class="openingHours">
          <p>OPENING HOURS</p>
          <div class="info">
            <p>Weekdays 10:00am - 9:00pm</p>
            <p>Weekends 9:00am - 10:00pm</p>
          </div>
        </div>
      </div>
      <div class="lines"></div>
    </main>
    <main class="additional-information">
      <div class="additionalInfo">
        <p class="copyright">&copy Lounge 2025</p>
        <p class="pipe">|</p>
        <p class="design">Design by</p>
        <p>StyleShout</p>
        <p class="pipe">|</p>
        <p class="design">Distributed by</p>
        <p>ThemeWagon</p>
      </div>
      <button class="upArrow" @click="scrollToTop">
        <Icon name="uil:arrow-up" size="25" />
      </button>
    </main>
  </div>
</template>
<style scoped>
.maincontainer {
  font-family: "Segoe UI", sans-serif;
  color: white;
  background-color: #0a0a0a;
}

.navbar {
  display: flex;
  align-items: center;
  margin-top: 10px;
  justify-content: space-between;
  padding: 20px 80px;
  background-color: #0a0a0a;
  position: sticky;
  top: 0;
  z-index: 1000;
}
.logo {
  font-size: 28px;
}

.nav-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.nav-links {
  display: flex;
  gap: 30px;
}
.nav-links a {
  text-decoration: none;
  color: #666;
  font-size: 15px;
  transition: color 0.3s;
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
}

#intro {
  display: flex;
  gap: 30px;
  padding: 100px 80px;
}
.firstpart {
  display: flex;
  flex-direction: column;
  flex: 1;
  position: relative;
}
.firstcontent {
  position: absolute;
  left: 40%;
  bottom: 10%;
}

.big {
  position: absolute;
  font-size: 170px;
  font-weight: 400;
  top: -40px;
  left: 130px;
  line-height: 0.9;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
}
.secondpart {
  flex: 1;
}
.thirdpart {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 30px;
}
.img1 {
  width: 400px;
  height: 500px;
}
.img2 {
  width: 400px;
  height: 250px;
}
.tags {
  display: flex;
  gap: 20px;
}
.tags a {
  text-decoration: none;
  color: #666;
}
.paragraph {
  font-size: 20px;
  color: #bfc1c0;
  margin-top: -1rem;
}
.line {
  width: 100px;
  height: 1px;
  background-color: #131313;
}
.space {
  display: flex;
  align-items: center;
  gap: 30px;
}
.space p {
  font-family: italic;
  font-size: 30px;
}

.img3 {
  flex: 1;
  display: flex;
  width: 450px;
  height: 450px;
  margin-top: 50px;
}
.numbers {
  color: #666;
}
.headings {
  font-size: 80px;
  font-weight: 400;
  margin-top: -1rem;
}

.about {
  display: flex;
  align-items: flex-start;
  gap: 300px;
  margin: 0 80px;
  margin-top: 160px;
  position: relative;
}
.data {
  position: sticky;
  top: 100px;
  align-self: flex-start;
  width: 35%;
}
.text {
  width: 60%;
  color: #bfc1c0;
}

.text p {
  font-size: 20px;
  margin-top: 30px;
}
.menu {
  display: flex;
  align-items: flex-start;
  gap:100px;
  margin:160px 80px 0;
}
.menu > div:first-child {
  width: 35%;
  position: sticky;
  top: 100px; 
}

.listss {
  border-top: 1px solid #1c1b1b;
  border-bottom: 1px solid #1c1b1b;
  font-size: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 400px;
  padding: 10px 30px;
  cursor: pointer;
}
.listss.active {
  background-color: #366b58;
}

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
    transform: translateX(-20px); /* slightly to the left */
    opacity: 0;
  }
  to {
    transform: translateX(0); /* back to original position */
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
  font-size: 20px;
}
.list-container {
  margin-top: 60px;
  background-color: #0b0b0b;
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
  gap: 20px;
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
}
#signature,
#pastries,
#treats {
  width: 100%;
  position: relative;
  color: #bfc1c0;
}

.signature-items {
  border: 1px solid #1c1b1b;
  padding: 5px 50px;
  margin-top: 25px;
  background-color: #1a1a1a;
}
.items {
  font-size: 25px;
  color: white;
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
}
.gallery {
  margin: 0 80px;
}
.gallery-images {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0px;
  margin-top: 80px;
}
.coffee-images {
  width: 100%;
  height: auto;
  display: block;
  transition: filter 1s ease, transform 1s ease;
  cursor: pointer;
}
.image-wrapper {
  overflow: hidden;
  display: inline-block;
  position: relative;
}

.image-wrapper:hover .coffee-images {
  filter: brightness(50%);
  transform: scale(1.05);
}

.description {
  margin-top: 50px;
  text-align: center;
  font-size: 40px;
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
  margin-top: 30px;
  line-height: 30px;
  font-size: 20px;
  color: #b5b4b4;
}
.address {
  color: #666;
  margin-top: -1rem;
}
.dot {
  width: 10px;
  height: 10px;
  background-color: gray;
  border-radius: 50%;
  margin-top: 50px;
  cursor: pointer;
}
.activedot {
  background-color: white;
}

.dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #666;
}
.subscriptionContainer {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  position: relative;
}
.subscription {
  text-align: center;
  margin-top: 100px;
  background-color: #1a1a1a;
  padding: 50px 60px;
  font-size: 1.3rem;
  z-index: 999;
  line-height: 10px;
}
.email {
  display: flex;
  justify-content: space-between;
  border: 1px solid rgb(66, 66, 66);
  margin-top: 40px;
  margin-bottom: 10px;
  border-radius: 50px;
}
.email-section {
  font-size: 1.1rem;
  padding: 20px 20px;
  border: none;
  color: white;
  width: 20em;
  background-color: #1a1a1a;
  outline: none;
  border-radius: 50px;
}

.message {
  color: rgb(173, 82, 82);
  font-size: 15px;
  margin: 0 auto;
  width: 32rem;
  line-height: 1.3rem;
}

.subscribe-section {
  background-color: #366b58;
  border-radius: 999px;
  padding: 8px 40px;
  font-size: 1.1rem;
  cursor: pointer;
  border: none;
  outline: none;
  color: white;
}

.subscribe-section:hover {
  background-color: #344d45;
  transition: background-color 2s;
}

.horizontal-line {
  width: 90%;
  height: 1px;
  background-color: #131313;
  position: absolute;
  margin-top: 100px;
}
.details {
  display: flex;
  padding: 200px 70px;
}
.logoName {
  flex: 1;
  font-size: 40px;
}
.apps {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}
.location,
.contacts,
.openingHours {
  flex: 1;
  font-size: 20px;
  color: #366b58;
}
.info {
  margin-top: 15px;
  margin-bottom: 10px;
  color: #666;
}
.additional-information {
  display: flex;
  justify-content: space-between;
  padding: 50px 70px;
}
.additionalInfo {
  display: flex;
  margin-top: 5px;
  gap: 20px;
}
.pipe {
  color: #3a3838;
}
.copyright {
  color: gray;
}
.design {
  color: gray;
}
.upArrow {
  width: 50px;
  height: 50px;
  border: 1px solid white;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgb(6, 6, 6);
  color: #cdc9c9;
}
.footer {
  width: 100%;
}

.scroll-text-circle {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto;
}
.center-icon {
  position: absolute;
  top: 100%;
  left: 60%;
  transform: translate(-50%, -50%);
  color: #6bbfa4;
  z-index: 2;
}

.rotating-text {
  width: 110px;
  height: 110px;
  animation: rotateText 15s linear infinite;
  margin-top: 50px;
}

@keyframes rotateText {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.image-wrapper .plus-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: none;
  border: none;
  font-size: 1rem;
  color: #fff;
  opacity: 0;
  transition: opacity 0.3s ease;
  cursor: pointer;
}

.image-wrapper:hover .plus-icon {
  opacity: 1;
  pointer-events: auto;
}

.image-wrapper {
  cursor: pointer;
}
.coffee-images {
  width: 100%;
  height: auto;
  display: block;
}

.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  flex-direction: column;
}

.preview-image {
  max-width: 100%;
  max-height: 100%;
  border-radius: 10px;
  margin-bottom: 2px;
  width: 70%;
  height: 95%;
  animation: zoomIn 0.3s ease forwards;
}

@keyframes zoomIn {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 2rem;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  z-index: 10000;
}

.close-button {
  position: absolute;
  top: 1rem;
  right: 2rem;
  font-size: 2rem;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
}

.arrow.left {
  left: 2rem;
}

.arrow.right {
  right: 2rem;
}

.arrow.disabled {
  opacity: 0.3;
  cursor: not-allowed;
  pointer-events: none;
}

.slide-left-enter-from {
  transform: translateX(100%);
  opacity: 0;
}
.slide-left-enter-to {
  transform: translateX(0%);
  opacity: 1;
}
.slide-left-leave-from {
  transform: translateX(0%);
  opacity: 1;
}
.slide-left-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-right-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}
.slide-right-enter-to {
  transform: translateX(0%);
  opacity: 1;
}
.slide-right-leave-from {
  transform: translateX(0%);
  opacity: 1;
}
.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.image-container {
  position: relative;
  width: 80vw;
  height: 80vh;
  overflow: hidden;
}

.preview-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.firstLine {
  width: 100%;
  height: 1px;
  background-color: #131313;
}

.dot.active {
  background-color: black;
}
</style>
