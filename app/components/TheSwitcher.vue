<script setup lang="ts">
const model = defineModel()
const props = defineProps({
  id: String,
  name: String,
  modelValue: {
    type: Boolean,
    default: false,
  },
})

// const emit = defineEmits(['update:modelValue']);
</script>

<template>
  <div class="switcher">

    <input
        type="checkbox"
        class="ios8-switch"
        :id="`checkbox-${props.id}`"
        :checked="props.modelValue"
        v-model="model"
    />
    <label :for="`checkbox-${props.id}`">{{ props.name }}</label>
  </div>
</template>

<style lang="scss" scoped>

input[type="checkbox"].ios8-switch {
  position: absolute;
  margin: 8px 0 0 16px;
}
input[type="checkbox"].ios8-switch + label {
  position: relative;
  padding: 5px 0 0 50px;
  line-height: 2.0em;
  cursor: pointer;
}
input[type="checkbox"].ios8-switch + label:before {
  content: "";
  position: absolute;
  display: block;
  left: 0;
  top: 0;
  width: 40px; /* x*5 */
  height: 24px; /* x*3 */
  border-radius: 16px; /* x*2 */
  background: #707070;
  border: 1px solid #d9d9d9;
  -webkit-transition: all 0.3s;
  transition: all 0.3s;
}
input[type="checkbox"].ios8-switch + label:after {
  content: "";
  position: absolute;
  display: block;
  left: 2px;
  top: 2px;
  width: 20px; /* x*3 */
  height: 20px; /* x*3 */
  border-radius: 16px; /* x*2 */
  background: #fff;
  border: 1px solid #d9d9d9;
  -webkit-transition: all 0.3s;
  transition: all 0.3s;
}
input[type="checkbox"].ios8-switch + label:hover:after {
  box-shadow: 0 0 5px rgba(0,0,0,0.3);
}
input[type="checkbox"].ios8-switch:checked + label:after {
  margin-left: 16px;
}
input[type="checkbox"].ios8-switch:checked + label:before {
  background: #a18a68;
}
</style>