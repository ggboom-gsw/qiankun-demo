<script setup>
</script>

<template>
  <div>
    <img src="./assets/vue.svg" width="170" height="179" alt="Vue logo" />
    <h1>我是主应用main-app</h1>
    <nav>
      <router-link to="/">返回主应用</router-link>
      <router-link to="/react">加载react子应用</router-link>
    </nav>
    <router-view></router-view>
  </div>
</template>

<style scoped>
nav {
  margin: 20px 0;
}

nav a {
  margin: 0 10px;
  text-decoration: none;
  color: #2c3e50;
  padding: 5px 10px;
  border: 1px solid #2c3e50;
  border-radius: 4px;
}

nav a.router-link-active {
  background-color: #2c3e50;
  color: white;
}
</style>
