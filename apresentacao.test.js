const {apresentarUsuario, apresentarUsuarioComIdade, apresentarDespedida, prepararRecado} = require('./apresentacao')

//cenario 1 testar mensagem de boa vindas com o nome completo

test('Deve retonar a mensagem  de boas vindas  para o usuário com o nome completo', () => {
    const resultado  = apresentarUsuario('João', 'Pereira');
    
    expect(resultado).toBe('Olá João Pereira! Bem-vindo(a) ao nosso site.');
})



test('Deve retonar a mensagem  de boas vindas  para o usuário com o nome completo', () => {
    const resultado  = apresentarUsuarioComIdade('Maria', 'Silva', 25);
    
    expect(resultado).toBe('Olá Maria Silva, 25 anos! Bem-vindo(a) ao nosso site.');
})



test('Deve retonar a mensagem  de despedida  para o usuário com o nome completo', () => {
    const resultado  = apresentarDespedida('Carlos', 'Souza');

    expect(resultado).toBe('Até logo Carlos Souza! Volte sempre.');
})

test('Deve retonar a mensagem  de recado  para o usuário com o nome completo', () => {
    const resultado = prepararRecado('Ana', 'Costa');
    expect(resultado).toBe('Olá, Ana Costa! Temos um recado importante para você.');
})