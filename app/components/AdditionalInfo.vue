<script setup lang="ts">
import {type IadditionalInfo } from "~/constants/constants";
import { GetAdditionalInfoApi } from "~/services/home";
import { ref,onMounted } from "vue";

const AdditionalInfo = ref<IadditionalInfo[]>([]);
// const isLoading = ref(true);

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const GetAdditionalInfo = async () => {
  const { status, data } = await GetAdditionalInfoApi();
  console.log("status", status);
  console.log("additionaldata", data);
  if (status === 200) {
    AdditionalInfo.value = data;
    // isLoading.value = false;
  } else {
    AdditionalInfo.value = [];
    // isLoading.value = true;
  }
};
onMounted(() => {
  GetAdditionalInfo();
});
</script>

<template>
  <main class="additional-information">
    <div class="additionalInfo">
      <p class="copyright">{{ AdditionalInfo[0]?.copyright }}</p>

      <p class="pipe">|</p>
      <div class="styleshout">
        <p class="design">{{ AdditionalInfo[0]?.design.slice(0,10) }}</p>
        <p class="names">{{ AdditionalInfo[0]?.design.slice(10) }}</p>
      </div>
      <p class="pipe">|</p>
      <div class="themewagon">
        <p class="design">{{ AdditionalInfo[0]?.distribution.slice(0,15) }}</p>
        <p class="names">{{ AdditionalInfo[0]?.distribution.slice(15) }}</p>
      </div>
    </div>
    <button class="upArrow" @click="scrollToTop">
      <Icon name="uil:arrow-up" size="25" />
    </button>
  </main>
</template>

<style scoped>
.additional-information {
  display: flex;
  justify-content: space-between;
  padding: 20px 70px;
  font-family: "Roboto Flex", sans-serif;
}
.additionalInfo {
  display: flex;
  margin-top: 5px;
  gap: 20px;
  margin: 0 80px;
  margin-left: 1rem;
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
.names {
  margin-left: -1rem;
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
.styleshout {
  display: flex;
  gap: 20px;
}

.themewagon {
  display: flex;
  gap: 20px;
}

@media (max-width: 768px) {
  .copyright,
  .design,
  .names {
    font-size: 15px;
  }

  .additionalInfo {
    margin: 0 10px;
    margin-bottom: 50px;
    gap: 5px;
  }
  .additional-information {
    padding: 20px 30px;
  }
  .names {
    margin-left: 0;
  }

  .styleshout {
    gap: 5px;
  }

  .themewagon {
    gap: 5px;
  }
}

@media (max-width: 619px) {
  .additionalInfo {
    display: block;
    gap: 5px;
  }
  .pipe {
    display: none;
  }

  .styleshout {
    margin-top: -1rem;
  }

  .themewagon {
    margin-top: -1rem;
  }
}

@media (max-width: 426px) {
  .upArrow {
    width: 40px;
    height: 40px;
    margin-top: 3rem;
  }
  .styleshout,
  .themewagon {
    margin-top: -1.5rem;
  }
}

@media (max-width: 376px) {
}
@media (max-width: 320px) {
  .additional-information {
    padding: 20px 10px;
  }
}
</style>
