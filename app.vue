<template>
  <div id="app">
    <NuxtPage />
  </div>
</template>

<style>
/* Force background styles */
html, body, #app {
  margin: 0 !important;
  padding: 0 !important;
  width: 100% !important;
  min-height: 100vh !important;
}

body {
  background: linear-gradient(135deg, 
    #d4a5a5 0%, 
    #d4b896 15%, 
    #d4c896 30%, 
    #a5c4c4 45%, 
    #a5b8c4 60%, 
    #b8c4b8 75%, 
    #d4c896 90%, 
    #d4a5a5 100%) !important;
  background-size: 400% 400% !important;
  animation: gradientShift 20s ease infinite !important;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
</style>

