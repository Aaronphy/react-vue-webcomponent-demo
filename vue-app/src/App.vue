<script setup>
import { ref } from 'vue'

const title = ref('在 Vue 里使用的 React 计数器')
</script>

<template>
  <div class="app">
    <h1>Vue 3 项目</h1>
    <p class="intro">下方是封装成 Web Component 的 React 组件，通过 <code>&lt;react-counter&gt;</code> 使用：</p>

    <div class="demo">
      <react-counter
        :initial-count="10"
        :step="2"
        :title="title"
      />
    </div>

    <div class="demo">
      <react-counter
        initial-count="0"
        step="1"
        title="另一个计数器"
      />
    </div>
  </div>
</template>

<style scoped>
.app {
  font-family: system-ui, -apple-system, sans-serif;
  max-width: 600px;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1 {
  color: #42b883;
  margin-bottom: 0.5rem;
}

.intro {
  color: #666;
  margin-bottom: 1.5rem;
}

.intro code {
  background: #eee;
  padding: 0.2em 0.4em;
  border-radius: 4px;
  font-size: 0.9em;
}

.demo {
  margin-bottom: 1.5rem;
}
</style>
