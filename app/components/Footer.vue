<script setup lang="ts">
import {type Ifooter } from "~/constants/constants";
import { GetFooterApi, GetIconsApi } from "~/services/home";
import { ref,onMounted } from "vue";

const footer = ref<Ifooter[]>([]);
const icons = ref<Iicons[]>([]);

const GetFooter = async () => {
  const { status, data } = await GetFooterApi();
  console.log("status", status);
  console.log("footerdata", data);
  if (status === 200) {
    footer.value = data;
    // isLoading.value = false;
  } else {
    footer.value = [];
    // isLoading.value = true;
  }
};

onMounted(() => {
  GetFooter();
});

const GetIcons = async () => {
  const { status, data } = await GetIconsApi();
  console.log("status", status);
  console.log("iconsdata", data);
  if (status === 200) {
    icons.value = data;
    // isLoading.value = false;
  } else {
    icons.value = [];
    // isLoading.value = true;
  }
};

onMounted(() => {
  GetIcons();
});

const formatTo12Hour = (timeStr:any) => {
  if (!timeStr) return '';
  const [hourStr, minuteStr] = timeStr.split(':');
  let hour = parseInt(hourStr, 10);
  const minutes = minuteStr;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12; // converts 0 to 12
  return `${hour}:${minutes} ${ampm}`;
};
</script>

<template>
  <main class="footer">
    <div class="details">
      <div>
        <p class="logoName">Lounge.</p>
        <div class="apps"  >
          <Icon :name="icon.icon"  size="20" v-for="(icon, index) in icons" :key="index"/>
          <!-- <Icon name="uil:telegram-alt" size="20" />
          <Icon name="uil:instagram" size="20" />
          <Icon name="fa6-brands:whatsapp" size="20" /> -->
        </div>
      </div>

      <div class="add-Info">
        <div class="location">
          <p class="footerdata">LOCATION</p>
          <div class="info">
            <p class="address-info">{{ footer[0]?.location.slice(0, 27)}}</p>
            <p class="address-info">{{ footer[0]?.location.slice(27)}} </p>
          </div>
        </div>
        <div class="contacts">
          <p class="footerdata">CONTACTS</p>
          <div class="info">
            <p class="address-info">{{ footer[0]?.contactEmail }}</p>
            <p class="address-info">{{ footer[0]?.contactPhone }}</p>
          </div>
        </div>
        <div class="openingHours">
          <p class="footerdata">OPENING HOURS</p>
          <div class="info">
            <p class="address-info">Weekdays {{ formatTo12Hour(footer[0]?.weekDayStart) }} - {{ formatTo12Hour(footer[0]?.weekDayEnd)}}</p>
            <p class="address-info">Weekends {{  formatTo12Hour(footer[0]?.weekEndStart) }} - {{  formatTo12Hour(footer[0]?.weekEndEnd) }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="lines"></div>
  </main>
</template>

<style scoped>
.footer {
  width: 100%;
}
.details {
  display: flex;
  padding: 80px 70px;
  gap: 250px;
}

.add-Info {
  display: flex;
  gap: 100px;
  font-family: "Roboto Flex", sans-serif;
}
.logoName {
  flex: 1;
  font-size: 40px;
  font-family: "Playfair Display", serif;
}
.apps {
  display: flex;
  gap: 10px;
  margin-top: -1rem;
}
.location,
.contacts,
.openingHours {
  font-size: 20px;
  color: #366b58;
}
.info {
  color:#DFE0E0;
}
.address-info {
  font-size: 17px;
  margin-top:-0.5rem;
    /* line-height: -1px; */

}
.lines {
  margin: 0 80px;
  height: 1px;
  background-color: #131313;
}

@media (max-width: 1024px) {
  .details {
    padding: 80px 40px;
    gap: 50px;
    flex-direction: column;
  }

  .add-Info {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .lines {
    margin: 0 40px;
  }
}

@media (max-width: 638px) {
  .add-Info {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 20px;
  }
}

@media (max-width: 426px) {
  .footerdata {
    font-size: 13px;
  }
  .address-info {
    font-size: 17px;
  }
  .info {
    margin-top: 40px;
  }
  .details {
    padding: 80px 20px;
  }
}

@media (max-width: 376px) {
  .lines {
    margin: 0 10px;
  }
}

@media (max-width: 320px) {
  /* .footerdata{
    font-size: 13px;
  }
  .address-info{
    font-size: 17px;
  }
  .info{
    margin-top: 40px;
  }
  .details{
    padding: 80px 20px;
  } */
}
</style>
