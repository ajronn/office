<template>
  <div :class="style.grid">
    <nav>
      <slot name="menu" />
    </nav>
    <div :class="style.container">
        <header :class="style.header">
          <slot name="header" />
        </header>
        <main :class="style.content">
          <slot name="content" />
        </main>
    </div>
  </div>
</template>

<script setup lang="ts">

</script>

<style module="style">
.grid {
    display: grid;
    grid-template-columns: auto 1fr;

    background: red;

    width: 100vw;
    height: 100vh;

    overflow: hidden;
}

.container {
  display: grid;
  grid-template-rows: auto 1fr;

  height: 100vh;
  min-height: 0;

  overflow: hidden;
}

.header {
  flex-shrink: 0;
}

.content {
  overflow-y: auto;

  min-height: 0;
}

</style>
