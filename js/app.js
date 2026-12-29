const { createApp } = Vue;

createApp({
  data() {
    return {
      menuAberto: false,
      faqAberto: null,
      carrosselPausado: false,
      avaliacoes: window.AVALIACOES || { itens: [] },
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
    },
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
}).mount('#app');
