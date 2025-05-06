<template>
  <div class="app">
    <h1>Kalkulator Sederhana</h1>
    <div>
      <h3>tapi ganteng</h3>
    </div>
    <div class="inputs">
      <input type="number" v-model.number="angka1" placeholder="Angka pertama" />
      <input type="number" v-model.number="angka2" placeholder="Angka kedua" />
    </div>

    <div class="buttons">
      <button @click="hitung('+')">+</button>
      <button @click="hitung('-')">-</button>
      <button @click="hitung('*')">×</button>
      <button @click="hitung('/')">÷</button>
    </div>

    <h2 v-if="hasil !== null">Hasil: {{ hasil }}</h2>
  </div>
</template>

<script>
export default {
  data() {
    return {
      angka1: 0,
      angka2: 0,
      hasil: null,
    };
  },
  methods: {
    hitung(operator) {
      switch (operator) {
        case '+':
          this.hasil = this.angka1 + this.angka2;
          break;
        case '-':
          this.hasil = this.angka1 - this.angka2;
          break;
        case '*':
          this.hasil = this.angka1 * this.angka2;
          break;
        case '/':
          this.hasil = this.angka2 !== 0 ? this.angka1 / this.angka2 : 'Tidak bisa bagi 0';
          break;
      }
    },
  },
};
</script>

<style>
.app {
  text-align: center;
  padding: 2rem;
  font-family: Arial, sans-serif;
}
.inputs input {
  width: 120px;
  margin: 0.5rem;
  padding: 0.5rem;
}
.buttons button {
  margin: 0.5rem;
  padding: 0.5rem 1rem;
  font-size: 1.2rem;
}
</style>
