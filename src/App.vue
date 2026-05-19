<template>
  <Grid>
    <template #menu >
      <Menu />
    </template>
    <template #header>
      <Header />
    </template>
    <template #content>
      <RouterView />
    </template>
  </Grid>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import Grid from './modules/layout/grid/Grid.vue';
import Menu from './modules/layout/menu/Menu.vue';
import Header from './modules/layout/header/Header.vue';


</script>

<style scoped></style>
