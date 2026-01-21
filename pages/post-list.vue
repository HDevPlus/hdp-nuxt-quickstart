// pages/post-list.vue
<script setup>
import { ref } from 'vue';
const output = ref(null);
// Step 1 - Define data identifier 데이터 식별자 정의
const requestData = {
  'dataID':'GET_POST_LIST',
  'board_seq':1,
  'page':1,
  'list_per_page':20,
  'order':'create_date',
  'sort':'desc'
}
// Step 2 - Call the connector 커넥터 호출
const { output: result } = await useNuxtApp().$connector(requestData);
output.value = result;
</script>
<template>
  <!-- Step 3 - Use the received data 수신데이터 사용 -->
  <div class="post-list" v-if="output?.post_list?.length">
    <div v-for="item in output.post_list" :key="item.seq" >
      <h5>{{ item.subject }}</h5>
      <p>{{ item.content_without_html }}</p>
      <small>{{ item.reg_name }} · {{ item.create_date }}</small>
    </div>
  </div>
  <div v-else>
    <p>게시물이 없습니다.</p>
  </div>
</template>
<style scoped>
.post-list{
  width:50em;
  max-width:90%;
  padding:1em 2em;
  margin:0 auto;
}
.post-list h5{
  margin:0.5em 0;
}
.post-list > div{
  border:1px solid #ccc;
  border-radius:1em;
  padding:1em 1.5em;
  margin:1em 0;
  background-color:#f1f1f1;
}
</style>
