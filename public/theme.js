// Aplica a tela escura antes da página aparecer, se a pessoa escolheu assim.
try {
  if (JSON.parse(localStorage.getItem('vesper-theme')) === 'dark') {
    document.documentElement.dataset.theme = 'dark'
  }
} catch {
  // navegador sem memória liberada: fica na tela clara
}
