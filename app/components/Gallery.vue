<script setup lang="ts">
import { type Igallery } from "~/constants/constants";
import { GetGalleryApi } from "~/services/home";
import { ref, onMounted } from "vue";

const about = ref(null);

const currentIndex = ref(0);
const isModalOpen = ref(false);
const transitionName = ref("slide-left");
const gallery = ref<Igallery[]>([]);

function openModal(index: any) {
  currentIndex.value = index;
  isModalOpen.value = true;

  transitionName.value = "slide-left";
}
function closeModal() {
  isModalOpen.value = false;
}

function nextImage() {
  if (currentIndex.value < gallery.value.length - 1) {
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

const GetGallery = async () => {
  const { status, data } = await GetGalleryApi();
  console.log("status", status);
  console.log("gallerydata", data);
  if (status === 200) {
    gallery.value = data;
    // isLoading.value = false;
  } else {
    gallery.value = [];
    // isLoading.value = true;
  }
};

onMounted(() => {
  GetGallery();
});
</script>
<template>
  <main class="gallery" id="gallery">
    <h3 class="numbers">03.</h3>
    <h1 class="headings">Gallery</h1>
    <div class="gallery-images" id="gallery-images">
      <div
        class="image-wrapper"
        v-for="(img, index) in gallery"
        :key="index"
        @click="openModal(index)"
      >
        <NuxtImg class="coffee-images" :src="img.image" />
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
          <div class="zoom-wrapper" v-if="isModalOpen">
            <Transition :name="transitionName" mode="out-in">
              <img
                :key="gallery[currentIndex]?.id"
                :src="gallery[currentIndex]?.image"
                class="preview-image"
              />
            </Transition>
          </div>
        </div>
        <button
          class="arrow right"
          @click="nextImage"
          :disabled="currentIndex === gallery.length - 1"
          :class="{ disabled: currentIndex === gallery.length - 1 }"
        >
          →
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.gallery {
  margin: 0 80px;
  margin-top: 300px;
}
.gallery-images {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0px;
  margin-top: 40px;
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
  cursor: pointer;
}

.image-wrapper:hover .coffee-images {
  filter: brightness(50%);
  transform: scale(1.05);
}
.numbers {
  color: #666;
  font-family: "Playfair Display", serif;
}
.headings {
  font-size: 80px;
  font-weight: 400;
  margin-top: -2rem;
  font-family: "Playfair Display", serif;
  color: #dfe0e0;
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
  z-index: 999999;
  flex-direction: column;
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

/* .slide-left-enter-from {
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
} */

/* .slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
} */

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.slide-left-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

.slide-left-leave-to,
.slide-right-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-left-enter-to,
.slide-left-leave-from,
.slide-right-enter-to,
.slide-right-leave-from {
  transform: translateX(0);
  opacity: 1;
}



.image-container {
  position: relative;
  width: 70vw;
  height: 95vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}


/* .preview-image {
  width: auto;
  max-width: 100vw;
  max-height: 100vh;
  object-fit: contain;
  width: 90%;
} */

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

.zoom-wrapper {
  animation: zoomIn 0.2s ease-out forwards;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1024px) {
  .gallery {
    margin: 0 40px;
    margin-top: 200px;
  }
}

@media (max-width: 786px) {
  .gallery-images {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
  .arrow {
    display: none;
  }
}
@media (max-width: 600px) {
  .gallery-images {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .gallery {
    margin: 0 20px;
    margin-top: 200px;
  }
  .headings {
    font-size: 50px;
  }
}
@media (max-width: 320px) {
  .gallery {
    margin: 0 10px;
    margin-top: 15rem;
  }
}
</style>
