// pages/post-create.vue
<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();
const output = ref(null);
// Step 1 : Define data identifier 데이터 식별자 정의
const requestData = {
  'dataID':'ADD_POST'
}
// Step 2 : Call the connector 커넥터 호출
const { output: result } = await useNuxtApp().$connector(requestData);
output.value = result;
</script>
<template>
  <!-- Step 3 : Set HTML attributes and use received data HTML 속성 지정 및 수신데이터 사용 -->
  <form id="frm_save_post">
    <input type="hidden" name="return_url" value="/post-list" />
    <div>
      <label for="board_seq">Board</label>
      <select id="board_seq" name="board_seq">
        <option v-for="board in output.board_list" :value="board.seq">{{board.board_name}}</option>
      </select>
    </div>
    <div>
      <label for="subject">Post subject</label>
      <input type="text" id="subject" name="subject" value="" placeholder="Input Subject" />
    </div>
    <div>
      <label for="email">Writer email</label>
      <input type="text" id="email" name="email" value="" placeholder="Input email" />
    </div>
    <div>
      <label for="cell_phone">Writer mobile number</label>
      <input type="text" id="cell_phone" name="cell_phone" value="" placeholder="Input mobile number" />
    </div>
    <div>
      <label for="reg_name">Writer name</label>
      <input type="text" id="reg_name" name="reg_name" value="" placeholder="Input name" />
    </div>
    <div>
      <label for="reg_name">Password</label>
      <input type="password" id="password" name="password" value="" placeholder="Input password" />
    </div>
    <div>
      <label for="content">Post content</label>
      <textarea id="content_1" name="content[]" rows="10" value="" placeholder="Input content"></textarea>
    </div>
    <div>
      <button type="submit">저장</button>
    </div>
  </form>
</template>
<style scoped>
#frm_save_post{
  width:50em;
  max-width:90%;
  padding:1em 2em;
  margin:0 auto;
  border-radius:1em;
  background-color:#f1f1f1;
}
#frm_save_post label{
  display:block;
  margin:0.5em 0;
}
#frm_save_post > div {
  padding:0.5em 0;
}
#frm_save_post input,
#frm_save_post select,
#frm_save_post textarea {
  width: 100%;
  padding: 0.6rem 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}
#frm_save_post button{
  padding:0.5em 1.5em;
}
</style>
