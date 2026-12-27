/* =====================================================================
   AJUSTES DO PAPAI
   Pode mudar o que está entre aspas e os números. Salve e suba de novo.
   (Quase tudo isto também dá para mudar dentro do jogo, segurando a
   estrelinha do menu por 3 segundos.)
   ===================================================================== */
const CONFIG = {
  nome: 'CECÍLIA',                // de 2 a 10 letras
  vila: 'Vila Vaga-lume',         // nome provisório da vila
  minutosAteANoite: 15,           // tempo de jogo até a vila ficar com sono (0 = nunca)
  minutosDeDescanso: 20,          // depois de dormir, quanto tempo até o sol nascer
  legendas: true,                 // mostra a fala escrita embaixo
  volumeMusica: 0.5,
  volumeEfeitos: 0.9,
  volumeVoz: 1,

  // Se você colocar arquivos de voz na pasta "sons", escreva aqui o nome
  // de cada um com a terminação. Exemplo: ['prefeito_chegada.mp3', 'num_1.mp3']
  vozesGravadas: [],

  // Quem fala o quê. {nome} vira o nome dela e {vila} o nome da vila.
  falas: {
    // história
    prefeito_carta: 'Oi, {nome}! Aqui é o prefeito. As luzes da nossa vila apagaram!',
    prefeito_carta2: 'Só você consegue acender tudo de novo. Vem para a {vila}?',
    guia_roupa: 'Qual roupa você vai usar hoje?',
    guia_mala: 'Vamos fazer a mala! Escolhe três brinquedos.',
    guia_viagem: 'Lá vamos nós!',
    guia_mapa: 'Olha, tem uma luz piscando! Vamos lá?',
    guia_luz: 'Você acendeu uma luz da vila!',
    guia_livre: 'Agora a vila é sua. Pode brincar onde quiser!',
    guia_presente: 'Você ganhou um presente! Qual dos dois você quer?',
    // fase 1: a casa
    prefeito_chegada: 'Oi, {nome}! Bem-vinda à {vila}!',
    prefeito_casa: 'Qual casa vai ser a sua?',
    prefeito_moedas: 'A casa custa três moedas. Põe as moedas na caixa!',
    prefeito_chave: 'A casa é sua! Olha a chave.',
    // fase 2: o nome
    prefeito_placa: 'Falta o seu nome na porta. Vamos montar?',
    prefeito_placa_ok: '{nome}! Agora todo mundo sabe quem mora aqui.',
    guia_escreve: 'Agora escreve com o dedo. Segue o vaga-lume!',
    // fase 3: o cachorro
    guia_porta: 'Toc, toc! Tem alguém na porta.',
    prefeito_cachorro: 'É um cachorrinho! Acho que gostou de você.',
    guia_ossos: 'Ele está com fome! Põe os ossinhos na tigela.',
    guia_quer: 'Ele quer...',
    guia_pronto: 'Quando terminar, aperta a patinha.',
    guia_demais: 'Opa, tem osso demais. Vamos tirar um?',
    guia_falta: 'Ainda falta! Vamos contar juntos.',
    guia_cachorro_ok: 'Ele adorou! Agora ele mora com você.',
    // fase 4: a padaria
    fuba_oi: 'Oi, meu bem! O pão acabou de sair do forno.',
    fuba_tem: 'Olha quantos pães já tem na cesta.',
    fuba_mais_um: 'Põe mais um para mim?',
    fuba_mais_dois: 'Põe mais dois para mim?',
    fuba_quantos: 'E agora, quantos pães ficaram?',
    fuba_ok: 'Isso mesmo!',
    fuba_conta: 'Vamos contar juntas?',
    fuba_demais: 'Opa, esse quer voltar para o forno.',
    fuba_obrigada: 'Obrigada, minha heroína!',
    // fase 5: o bebê
    guia_quartinho: 'Vai chegar um bebê! Vamos arrumar o quartinho?',
    prefeito_bebe: 'Olha quem chegou!',
    guia_mamar: 'Ele quer mamar. Dá a mamadeira?',
    guia_berco: 'Ele ficou com soninho. Põe ele no berço?',
    guia_carneiros: 'Vamos contar carneirinhos? Aperta um de cada vez!',
    guia_dormiu: 'Shhh... o bebê dormiu.',
    // a festa
    prefeito_festa: 'Hoje tem festa! Escreve o seu nome no céu com as lanternas.',
    prefeito_festa_ok: 'A vila inteira acendeu! Obrigado, {nome}!',
    // noite e manhã
    prefeito_noite: 'A vila está ficando com sono. Vamos para a cama?',
    prefeito_boa_noite: 'Boa noite, {nome}. A vila espera você amanhã.',
    prefeito_bom_dia: 'Bom dia, {nome}! Está tudo do jeito que você deixou.',
    // roupas
    roupa_dia: 'Roupa de brincar!', roupa_ceu: 'Heroína do céu!', roupa_pijama: 'Pijama quentinho!',
    roupa_fitas: 'Heroína das fitas!', roupa_boiadeira: 'Boiadeira!', roupa_sereia: 'Sereia!',
    // elogios (ela ouve um por vez)
    muito_bem_1: 'Muito bem!', muito_bem_2: 'Você conseguiu!', muito_bem_3: 'Que legal!',
    quase_1: 'Quase! Tenta de novo.', quase_2: 'Esse não é daí. Procura outro lugar!',
    // números
    num_1: 'um', num_2: 'dois', num_3: 'três', num_4: 'quatro', num_5: 'cinco',
    num_6: 'seis', num_7: 'sete', num_8: 'oito', num_9: 'nove', num_10: 'dez',
    ossos_1: 'um ossinho!', ossos_2: 'dois ossinhos!', ossos_3: 'três ossinhos!', ossos_4: 'quatro ossinhos!', ossos_5: 'cinco ossinhos!'
  }
};
