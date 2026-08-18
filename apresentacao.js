const { criarNome, mensagemBoasVindas, mensagemDespedida, mensagemRecado } = require('./textos');


function apresentarUsuario(nome, sobrenome) {
    const nomeCompleto = criarNome(nome, sobrenome)
    
    return mensagemBoasVindas(nomeCompleto)
}



function apresentarUsuarioComIdade(nome, sobrenome, idade) {
    const nomeCompleto = criarNome(nome, sobrenome, idade)
    return mensagemBoasVindas(nomeCompleto)
}





function apresentarDespedida(nome, sobrenome) {
    const nomeCompleto = criarNome(nome, sobrenome);
    return mensagemDespedida(nomeCompleto);
}

function prepararRecado(nome, sobrenome) {
  const nomeCompleto = criarNome(nome, sobrenome);
  return mensagemRecado(nomeCompleto);
}


module.exports = {
    apresentarUsuario,
    apresentarUsuarioComIdade,
    apresentarDespedida,
    prepararRecado,
};

