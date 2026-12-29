(function (global) {
  const curty = global.curty;

  curty.component('blog', () => {

    const { async: runAsync } = curty;

    runAsync('/api/usuarios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer seu-token'
      },
      body: JSON.stringify({ nome: 'Ana' }),
      onStart: () => { /* antes da requisição */ },
      onSuccess: data => { /* resposta JSON ou texto */ },
      onError: error => { /* falha de rede ou HTTP */ },
      onFinally: () => { /* sempre ao terminar */ }
    });

    return `
    
    `;
  });
})(window);
