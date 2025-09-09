<script setup lang="ts">
import { ref, onMounted } from "vue";
import { gsap } from "gsap";
import { GetImagesApi, GetIntroApi, GetSocialMediaApi } from "~/services/home";
import {type Iintro,type Iimages,type IsocialMedia} from "~/constants/constants";


const welcomeRef = ref(null);
const bigRef = ref(null);
const paragraphRef = ref(null);
const lineRef = ref(null);
const tagsRef = ref(null);
const circleRef = ref(null);

const img1Ref = ref(null);
const img2Ref = ref(null);
const intro = ref<Iintro[]>([]);
const images = ref<Iimages[]>([]);
const socialMedia = ref<IsocialMedia[]>([]);
// const isLoading = ref(true);

const GetIntro = async () => {
  const { status, data } = await GetIntroApi();
  console.log("status", status);
  console.log("introdata", data);
  if (status === 200) {
    intro.value = data;
    // isLoading.value = false;
  } else {
    intro.value = [];
    // isLoading.value = true;
  }
};

const GetImages = async () => {
  const { status, data } = await GetImagesApi();
  console.log("status", status);
  console.log("imagesdata", data);
  if (status === 200) {
    images.value = data;
    // isLoading.value = false;
  } else {
    images.value = [];
    // isLoading.value = true;
  }
};

const GetSocialMedia = async () => {
  const { status, data } = await GetSocialMediaApi();
  console.log("status", status);
  console.log("mediadata", data);
  if (status === 200) {
    socialMedia.value = data;
    // isLoading.value = false;
  } else {
    socialMedia.value = [];
    // isLoading.value = true;
  }
};

onMounted(() => {
  GetIntro();
});

onMounted(() => {
  GetImages();
});
onMounted(() => {
  GetSocialMedia();
});

onMounted(() => {
  const tl = gsap.timeline();

  tl.from(img1Ref.value, {
    opacity: 0,
    duration: 1,
    ease: "power2.out",
  });

  tl.from(img2Ref.value, {
    opacity: 0,
    duration: 1,
    ease: "power2.out",
  });

  tl.from(welcomeRef.value, {
    y: 100,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
  })

    .from(bigRef.value, {
      y: 100,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    })

    .from(lineRef.value, {
      y: 100,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    })

    .from(paragraphRef.value, {
      y: 100,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    })

    .from(tagsRef.value, {
      y: 100,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    })

    .from(circleRef.value, {
      y: 100,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    });
});

const about = ref("");

const emit = defineEmits<{
  "on-input": [value: string | null];
}>();

function scrollToAbout() {
  emit("on-input", "scroll-to-about");
}
</script>

<template>
  <main id="intro">
    <div class="firstpart">
      <div v-for="data in intro" :key="String(data.id)">
        <div class="space" ref="welcomeRef">
          <div class="line"></div>
          <p class="welcome">{{ data.greet }}</p>
        </div>
        <h1 class="big" ref="bigRef">{{ data.name }}</h1>
      </div>
      <div class="firstcontent">
        <div class="scroll-text-circle" ref="circleRef">
          <Icon
            name="uil:arrow-down"
            size="40"
            class="center-icon"
            @click="scrollToAbout"
          />
          <svg
            viewBox="0 0 240 240"
            class="rotating-text"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <path
                id="circlePath"
                d="
          M 120, 120
          m -95, 0
          a 95,95 0 1,0 190,0
          a 95,95 0 1,0 -190,0
        "
              />
            </defs>
            <text
              fill="#888"
              font-size="18"
              letter-spacing="4"
              word-spacing="10"
            >
              <textPath href="#circlePath" startOffset="0%">
                SCROLL DOWN SCROLL DOWN SCROLL DOWN
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </div>
    
    <div class="secondpart" >
      <img 
        ref="img1Ref"
        class="img1"
        :src="images[0]?.image"
        /> 
    </div>

    <div class="thirdpart">
      <img
        ref="img2Ref"
        class="img2"
        :src="images[1]?.image"
      />
      <div class="firstLine" ref="lineRef"></div>
      <p class="paragraph" ref="paragraphRef">
        Savor moments of bliss with every sip, as our expertly crafted coffees
        and delectable pastries embrace your senses.
      </p>
      <!-- <div class="tags" ref="tagsRef">
        <a href="">{{ socialMedia[0]?.name }}</a>
        <a href="">{{ socialMedia[1]?.name }}</a>
        <a href="">{{ socialMedia[2]?.name }}</a>
        <a href="">{{ socialMedia[3]?.name }}</a>
      </div> -->
      <div class="tags" ref="tagsRef">
        <a href=""  v-for="media in socialMedia" :key="media.id">{{ media.name }}</a>
      </div>
    </div>
  </main>
</template>

<style scoped>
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
  bottom: 2%;
}
.firstLine {
  width: 100%;
  height: 1px;
  background-color: #131313;
}
.big {
  position: absolute;
  font-size: 180px;
  font-weight: 100;
  top: -60px;
  left: 100px;
  line-height: 0.9;
  font-family: "Playfair Display", serif;
  color: rgb(226, 223, 223);
}
p.welcome {
  font-family: "Playfair Display", serif;
  font-style: italic;
  color: rgb(192, 190, 190);
  font-size: 24px;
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
  height: 550px;
}
.img2 {
  width: 400px;
  height: 250px;
}
.tags {
  z-index: 99999;
  display: flex;
  flex-direction: row;
  gap: 20px;
}
.tags a {
  text-decoration: none;
  color: #666;
  font-size: 18px;
}
.paragraph {
  font-size: 18px;
  color: #bfc1c0;
  margin-top: -1rem;
  font-family: "Roboto Flex", sans-serif;
  line-height: 1.6;
}
.line {
  width: 80px;
  height: 1px;
  background-color: #3a3939;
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
  margin-top: -2rem;
}

.scroll-text-circle {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto;
  transform: translateX(-50px);
}
.center-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #6bbfa4;
  z-index: 1;
  cursor: pointer;
}

.rotating-text {
  width: 100px;
  height: 100px;
  animation: rotateText 15s linear infinite;
  margin-top: 50px;
  display: block;
}

@keyframes rotateText {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@media (max-width: 1024px) {
  .line {
    display: none;
  }
  .big {
    left: 0%;
    top: -70px;
  }
  .img1 {
    width: 268px;
    height: 368px;
  }
  .img2 {
    width: 282px;
    height: 161px;
  }
  #intro {
    padding: 100px 40px;
  }
  .firstcontent {
    bottom: -30%;
    left: 20%;
  }
}
@media (max-width: 768px) {
  .firstcontent {
    display: none;
  }
  .img2 {
    position: absolute;
    left: 5%;
    bottom: -15%;
    width: 331px;
    height: 189px;
  }
  .img1 {
    width: 349px;
    height: 480px;
  }

  .big {
    font-size: 120px;
    top: -5%;
    z-index: 999;
  }
  p.welcome {
    font-size: 1.5rem;
  }
  .img1 {
    position: absolute;
    right: 40px;
  }
  p.paragraph {
    z-index: 9999;
    position: absolute;
    width: 42%;
    bottom: -1%;
    right: 45px;
    font-size: 1rem;
  }
  .tags {
    position: absolute;
    bottom: -10%;
    right: 30%;
    font-size: 20px;
  }
}

@media (max-width: 425px) {
  #intro {
    padding: 50px 20px;
  }

  .img1 {
    width: 255px;
    height: 351px;
  }

  h1.big {
    font-size: 70px;
  }
  p.welcome {
    font-size: 20px;
  }
}
@media (max-width: 430px) {
  #intro {
    padding: 100px 20px;
  }
  .img1 {
    width: 250px;
    height: 350px;
  }
  .img2 {
    width: 232px;
    height: 132px;

    top: 68%;
  }
  h1.big {
    font-size: 80px;
  }
  p.welcome {
    font-size: 15px;
    width: 100%;
    /* z-index:999;
    margin-top:20px; */
  }
  .firstLine {
    display: none;
  }
  p.paragraph {
    /* z-index: 9999; */
    /* position: absolute; */
    width: 100%;
    /* bottom: -1%; */
    left: 20px;
    font-size: 1rem;
  }
  .space {
    gap: 0;
  }
  .tags {
    left: 20px;
    font-size: 15px;
  }
}

@media (max-width: 426px) {
  h1.big {
    font-size: 85px;
  }
  .img1 {
    width: 255px;
    height: 351px;
    margin-right: -2.6rem;
  }
  p.welcome {
    font-size: 1.3rem;
    margin-top: 2.2rem;
  }
  p.paragraph {
    bottom: -2rem;
  }
}

@media (max-width: 376px) {
  .img1 {
    width: 223px;
    height: 307px;
    margin-right: -2.6rem;
  }
  .img2 {
    margin-top: -2.5rem;
  }

  .big {
    font-size: 5px;
  }
  p.welcome {
    font-size: 1.1rem;
    margin-top: 2.2rem;
  }
  .tags {
    bottom: -2.5rem;
  }
  p.paragraph {
    font-size: 15px;
    line-height: 1.5rem;
  }
}
@media (max-width: 320px) {
  .img1 {
    width: 186px;
    height: 286px;
    margin-right: -2.6rem;
  }
  .img2 {
    margin-top: -2rem;
    width: 180px;
    height: 102px;
  }
  p.welcome {
    font-size: 1rem;
    letter-spacing: -0.06rem;
    margin-top: 2rem;
  }
  .tags {
    bottom: -0.2rem;
  }
  p.paragraph {
    font-size: 0.9rem;
    line-height: 25px;
    bottom: 2rem;
  }
}
</style>
