<script setup lang="ts">
import axios from "axios";
import { type Isubscription } from "~/constants/constants";
import { GetSubscriptionApi } from "~/services/home";
import { ref, onMounted } from "vue";

const aboutRef = ref(null);
const textRef = ref(null);
const email = ref("");
const message = ref("");
const successMsg = ref("");
const subscription = ref<Isubscription[]>([]);

// const handleSubscribe = () => {
//   if (!email.value) {
//     message.value = "Please enter an email address";
//   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
//     message.value = "Please enter a valid email address";
//   } else {
//     successMsg.value =
//       "Almost finished... We need to confirm your email address. To complete the subscription process, please click the link in the email we just sent you.";
//     postEmail();
//     email.value = "";
//   }
// };

const handleSubscribe = () => {
  if (!email.value) {
    message.value = "Please enter an email address";
    successMsg.value = ""; 
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    message.value = "Please enter a valid email address";
    successMsg.value = "";
  } else {
    message.value = ""; 
    successMsg.value =
      "Almost finished... We need to confirm your email address. To complete the subscription process, please click the link in the email we just sent you.";
    postEmail(); 
    email.value = "";
  }
};

const postEmail = async () => {
  try {
    const response = await axios.post("https://localhost:5011/api/Data/Email", {
      Email: email.value,
      createdBy: 1,
    });
    console.log("res", response);
    // responseMessage.value = response.data;
    email.value = "";
  } catch (error) {
    console.log(error);
    // if (error.response) {
    //   errorMessage.value =
    //     error.response?.data?.message ||
    //     "Something went wrong while sending the email.";
    // } else {
    //   errorMessage.value = "Network error, please try again later.";
    // }
  }
};

// function onInput(event: any) {
//   email.value = event.target.value;
//   message.value = "";
// }

function onInput(event: any) {
  email.value = event.target.value;
  message.value = "";       
  successMsg.value = "";    
}

const GetSubscription = async () => {
  const { status, data } = await GetSubscriptionApi();
  console.log("status", status);
  console.log("subscriptiondata", data);
  if (status === 200) {
    subscription.value = data;
    // isLoading.value = false;
  } else {
    subscription.value = [];
    // isLoading.value = true;
  }
};

onMounted(() => {
   GetSubscription();
});
</script>
<template>
  <div>
    <main class="subscriptionContainer">
      <div class="horizontal-line"></div>
      <div class="subscription">
        <div class="text">
          <p>{{ subscription[0]?.message.slice(0, 34) }}</p>
          <p>{{ subscription[0]?.message.slice(34) }}</p>
        </div>
        <div class="email">
          <input
            type="text"
            :placeholder="subscription[0]?.email"
            :value="email"
            @input="onInput"
            class="email-section" required
          />
          <button class="subscribe-section" @click="handleSubscribe">
            {{ subscription[0]?.subscriptionButton }}
          </button>
        </div>
        <p v-if="message" class="message">{{ message }}</p>
        <p v-else class="successMsg">{{ successMsg.slice(0,86) }}</p>
        <p class="successMsg">{{ successMsg.slice(86) }}</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.subscriptionContainer {
  width: fit-content;
  margin: 0 auto;
  font-family: "Roboto Flex", sans-serif;
}
.subscription {
  position: relative;
  z-index: 9999;
  background-color: #1a1a1a;
  padding: 50px 60px;

  /* display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center; */
}
.text {
  text-align: center;
  line-height: 10px;
  font-size: 1.3rem;
  color: #dfe0e0;
}
.email {
  display: flex;
  /* justify-content: space-around; */
  border: 1px solid rgb(66, 66, 66);
  margin-top: 40px;
  margin-bottom: 10px;
  border-radius: 50px;
}
.email-section {
  font-size: 1.1rem;
  padding: 20px 20px;
  padding-right: 160px;
  border: none;
  color: white;
  background-color: #1a1a1a;
  outline: none;
  border-radius: 50px;
  /* width: 100%; */
}

.message {
  color: #cc2323;
  font-size: 12px;
  line-height: 1.3rem;
  text-align: center;
}
.successMsg {
  text-align: center;
  font-size: 12px;
  color: #366b58;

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
  /* width:50%; */
}

.subscribe-section:hover {
  background-color: #344d45;
  transition: background-color 2s;
}
.horizontal-line {
  position: absolute;
  /* width: 90%; */
  left: 80px;
  right: 80px;
  /* margin: 80px 80px; */
  /* margin:0 auto; */
  margin-top: 120px;
  height: 1px;
  background-color: rgb(43, 42, 42);
}

@media (max-width: 768px) {
  .subscriptionContainer {
    width: 70%;
  }
  .email {
    flex-direction: column;
    border: none;
  }

  .email-section {
    padding-right: 0;
    border: none;
    text-align: center;
    background-color: #272626;
    /* width:100%; */
  }
  .subscription {
    padding: 40px 50px;
  }

  .subscribe-section {
    padding: 20px 50px;
    margin-top: 10px;
    /* width:100%; */
  }
  .horizontal-line {
    margin-top: 150px;
  }
}

@media (max-width: 601px) {
  .text {
    font-size: 15px;
  }
}

@media (max-width: 426px) {
  .horizontal-line {
    left: 20px;
    right: 20px;
  }
  .subscriptionContainer {
    width: 85%;
    padding-left: 10px;
  }
  .email-section,
  .subscribe-section {
    padding: 15px;
  }
  .subscription {
    padding: 40px 30px;
  }
}

@media (max-width: 376px) {
  .horizontal-line {
    display: none;
  }
  .subscriptionContainer {
    width: 100%;
    padding-left: 10px;
  }
  .email-section,
  .subscribe-section {
    padding: 15px;
  }
  .subscription {
    padding: 40px 10px;
  }
}

@media (max-width: 320px) {
}
</style>
