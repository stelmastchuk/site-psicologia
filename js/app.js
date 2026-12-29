const { createApp } = Vue;

// Carrossel de avaliações do Google. O template fica aqui (e não no HTML)
// para que, sem JS ou antes do Vue montar, nada de {{ }} apareça na página.
const AvaliacoesGoogle = {
  data() {
    return {
      carrosselPausado: false,
      avaliacoes: window.AVALIACOES || { itens: [] }
    };
  },
  methods: {
    estrelas(nota) {
      const n = Math.max(0, Math.min(5, Math.round(nota)));
      return '★'.repeat(n) + '☆'.repeat(5 - n);
    },
    passarAvaliacao(direcao) {
      const trilho = this.$refs.trilho;
      if (!trilho) return;
      const cartao = trilho.querySelector('.avaliacao');
      if (!cartao) return;
      const passo = cartao.offsetWidth + parseFloat(getComputedStyle(trilho).columnGap || 0);
      const fim = trilho.scrollWidth - trilho.clientWidth;
      let destino = trilho.scrollLeft + direcao * passo;
      if (direcao > 0 && trilho.scrollLeft >= fim - 4) destino = 0;
      if (direcao < 0 && trilho.scrollLeft <= 4) destino = fim;
      trilho.scrollTo({ left: destino, behavior: 'smooth' });
    }
  },
  mounted() {
    const semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.avaliacoes.itens.length > 1 && !semMovimento) {
      setInterval(() => {
        if (!this.carrosselPausado && !document.hidden) this.passarAvaliacao(1);
      }, 6000);
    }
  },
  template: `
    <section class="avaliacoes" v-if="avaliacoes.itens.length" aria-labelledby="avaliacoes-titulo">
      <div class="container">
        <div class="avaliacoes__cabecalho">
          <p class="eyebrow">Avaliações no Google</p>
          <h2 id="avaliacoes-titulo">Como este espaço tem sido percebido</h2>
          <span class="regua regua--centro"></span>
          <p class="avaliacoes__resumo" v-if="avaliacoes.nota">
            <span class="avaliacoes__estrelas" aria-hidden="true">{{ estrelas(avaliacoes.nota) }}</span>
            <strong>{{ String(avaliacoes.nota).replace('.', ',') }}</strong> de 5<template v-if="avaliacoes.total"> · {{ avaliacoes.total }} avaliações</template>
          </p>
        </div>
        <div class="avaliacoes__trilho" ref="trilho" tabindex="0" role="group" aria-label="Avaliações recebidas no Google"
             @mouseenter="carrosselPausado = true" @mouseleave="carrosselPausado = false"
             @focusin="carrosselPausado = true" @focusout="carrosselPausado = false"
             @touchstart.passive="carrosselPausado = true">
          <article class="avaliacao" v-for="(a, i) in avaliacoes.itens" :key="i">
            <p class="avaliacao__estrelas" role="img" :aria-label="'Nota ' + a.nota + ' de 5'">{{ estrelas(a.nota) }}</p>
            <p class="avaliacao__texto">{{ a.texto }}</p>
            <p class="avaliacao__autor">{{ a.autor }}<span v-if="a.data">{{ a.data }}</span></p>
          </article>
        </div>
        <div class="avaliacoes__controles">
          <button type="button" class="avaliacoes__seta" @click="passarAvaliacao(-1)" aria-label="Avaliação anterior" v-if="avaliacoes.itens.length > 1">‹</button>
          <a v-if="avaliacoes.perfilUrl" :href="avaliacoes.perfilUrl" target="_blank" rel="noopener" class="avaliacoes__link">Ver todas no Google</a>
          <button type="button" class="avaliacoes__seta" @click="passarAvaliacao(1)" aria-label="Próxima avaliação" v-if="avaliacoes.itens.length > 1">›</button>
        </div>
      </div>
    </section>
  `
};

createApp({
  data() {
    return {
      menuAberto: false,
      faqAberto: null,
      contatos: {
        whatsapp: 'https://wa.me/5544999677237?text=Ol%C3%A1%2C%20Giovana%21%20Encontrei%20seu%20site%20e%20gostaria%20de%20agendar%20uma%20sess%C3%A3o.',
        instagram: 'https://instagram.com/psi.giovanalopes',
        email: 'mailto:psi.giovanalopes@gmail.com'
      }
    };
  },
  methods: {
    toggleFaq(i) {
      this.faqAberto = this.faqAberto === i ? null : i;
    }
  },
  mounted() {
    if (!('IntersectionObserver' in window)) return;
    const alvos = document.querySelectorAll('section:not(#sobre)');
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revelado');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    alvos.forEach((s) => { s.classList.add('reveal'); obs.observe(s); });
  }
}).component('avaliacoes-google', AvaliacoesGoogle).mount('#app');
