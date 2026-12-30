/* ---------- conteúdo ---------- */
const PALAVRAS='mundo tempo forma maior noite lugar gente homem vídeo local morte filme campo cinco claro norte feliz gosto manhã papel forte fácil legal longo março junho perto único livre olhos sério festa nível abril irmão jogos julho ordem idade jeito valor texto época longe canal chefe razão união banco praia autor clube curso fundo rádio verde natal crime fonte globo líder massa monte preço corte menor visão leste santo crise sinal igual praça casal hotel preto breve chave cheio graça ótimo clima mídia perda termo chuva pobre setor louco oeste leite golpe moral palco prazo humor museu calor sítio frase curto rapaz motor nação avião disco etapa vírus áudio aviso conto navio solar seção atriz órgão ciclo herói recém drama moeda salão turno mamãe briga areia arroz coroa metal nariz rocha exame falso ideal dedos metrô lição tênis cópia elite firme fraco greve prato placa nobre barco frota sócio diabo aluno dieta poema suave fator limpo amplo botão móvel vigor duplo fruto ácido milho sabor chato exato tribo aéreo culto juízo pizza gordo lucro colar missa dobro norma piauí lento piano burro dente deusa dólar ombro circo vital vôlei êxito porco bravo pátio rival digno gesto nuvem tigre ícone apelo coral lagoa limão túnel couro vapor atlas grade bicho vilão vício bônus sexto gênio radar duelo ídolo balão dúzia gasto selva forno ninja altar batom farol fúria grato sábio balde barão berço lápis ópera blusa misto águia forró asilo cacau suíte tumor verbo vocal vácuo punho rubro pódio astro cauda servo brisa mania sabão fogão rigor bolos idoso jejum sueco cobra sutil ânimo freio sósia mural sinos louça lunar ciúme imune caldo cofre pudim vinil loção quilo suíço ápice ético trigo canoa pesca salsa manga samba dança conta carta livro amigo tarde vento terra folha flora fruta massa carne garfo mesas porta filho primo jovem ponte plano ideia sonho viola banda vidro tinta cinza largo justo certo calma risos beijo corpo braço perna rosto pente roupa calça bolsa lenço zebra pomba serra morro feira trens pista lente barra pedra ferro prata cobre ritmo verso letra turma prova concha onda surfe bucha sopro trono vespa polvo rugby jarra tecla caqui amora pavão ganso peixe ostra corda bolha panda tosse'.split(' ').filter((p,i,a)=>sem(p).length===5&&a.indexOf(p)===i);
const FORCA={
 'Praia':'guarda-sol|protetor solar|água de coco|castelo de areia|caranguejo|prancha de surfe|maresia|salva-vidas|cadeira de praia|frescobol|maré alta|concha|picolé|biquíni|quiosque|bronzeado|pé na areia|estrela-do-mar|canga|água-viva|queijo coalho|milho cozido|boia|chinelo|pôr do sol'.split('|'),
 'Animal':'tartaruga|golfinho|capivara|tamanduá|jacaré|papagaio|borboleta|baleia jubarte|cavalo-marinho|bicho-preguiça|tucano|ouriço|lobo-guará|girafa|hipopótamo|ornitorrinco|beija-flor|rinoceronte|tatu-bola|flamingo|arara-azul|quati|sagui|vaga-lume'.split('|'),
 'Comida':'feijoada|brigadeiro|pão de queijo|moqueca|coxinha|tapioca|acarajé|pastel|churrasco|pamonha|farofa|açaí|bolinho de chuva|camarão|escondidinho|vatapá|romeu e julieta|quindim|cuscuz|paçoca|caldo de cana|baião de dois|beijinho|rapadura'.split('|'),
 'Lugar do Brasil':'Florianópolis|Fernando de Noronha|Pantanal|Salvador|Gramado|Porto de Galinhas|Curitiba|Amazônia|Ouro Preto|Jericoacoara|Bonito|Paraty|Manaus|Chapada Diamantina|Lençóis Maranhenses|Ilhabela|Torres|Maceió|Olinda|Cristo Redentor|Cataratas do Iguaçu'.split('|'),
 'Objeto':'ventilador|travesseiro|liquidificador|lanterna|mochila|bicicleta|relógio|geladeira|violão|escada|chuveiro|tesoura|guarda-chuva|máquina de lavar|controle remoto|panela de pressão|saca-rolhas|espelho|martelo|binóculo'.split('|'),
 'Expressão':'pagar o pato|chutar o balde|engolir sapo|viajar na maionese|pisar na bola|quebrar o galho|cara de pau|lavar a roupa suja|encher linguiça|bater as botas|pulga atrás da orelha|matar cachorro a grito|segurar vela|dar uma mãozinha'.split('|')};
const FORCAS=Object.entries(FORCA).flatMap(([c,l])=>l.map(p=>[c,p]));
// Pergunta|certa|erradas: a primeira resposta é sempre a certa; a ordem é embaralhada na tela.
const QUIZ=Object.entries({
'Mar e praia':`Quantos corações tem um polvo?|Três|Um|Dois|Oito
Qual é o maior oceano da Terra?|Pacífico|Atlântico|Índico|Ártico
Qual é o maior animal do planeta?|Baleia-azul|Elefante-africano|Tubarão-baleia|Cachalote
O que mais influencia as marés?|A gravidade da Lua|O vento|A temperatura da água|Os terremotos
Entre os cavalos-marinhos, quem carrega os filhotes na bolsa?|O macho|A fêmea|Os dois|Nenhum dos dois
De que é feito o esqueleto dos tubarões?|Cartilagem|Osso|Quitina|Calcário
Que órgão falta à estrela-do-mar?|O cérebro|O estômago|A boca|O ânus
Quantas pernas tem um caranguejo, contando as pinças?|Dez|Oito|Seis|Doze
Qual é o maior peixe do mundo?|Tubarão-baleia|Tubarão-branco|Marlim-azul|Baleia-azul
Que ser produz as pérolas?|A ostra|O coral|O siri|A lula
Os golfinhos são o quê?|Mamíferos|Peixes|Répteis|Anfíbios
Os corais são o quê?|Animais|Plantas|Pedras|Algas
Qual é a principal substância que deixa o mar salgado?|Cloreto de sódio|Bicarbonato de sódio|Sulfato de cobre|Nitrato de prata
Qual é o ponto mais profundo conhecido do oceano?|Fossa das Marianas|Fossa de Porto Rico|Fossa de Java|Mar Morto
O que significa FPS no protetor solar?|Fator de proteção solar|Filtro para pele sensível|Força de proteção da superfície|Fórmula de pele e sol
Que cor de bandeira costuma indicar mar perigoso nas praias?|Vermelha|Verde|Azul|Branca`,
'Brasil':`Em que ano o Brasil declarou independência?|1822|1500|1889|1808
Qual estado brasileiro tem o maior litoral?|Bahia|Rio de Janeiro|Ceará|Santa Catarina
Qual é o menor estado do Brasil em área?|Sergipe|Alagoas|Espírito Santo|Rio de Janeiro
Qual é o maior estado do Brasil em área?|Amazonas|Pará|Mato Grosso|Minas Gerais
Quantos estados tem o Brasil, sem contar o Distrito Federal?|26|25|27|24
Fernando de Noronha pertence a qual estado?|Pernambuco|Rio Grande do Norte|Ceará|Bahia
Em que ano a Lei Áurea foi assinada?|1888|1822|1889|1850
Qual cidade é chamada de “Veneza brasileira”?|Recife|Santos|Salvador|Manaus
Jericoacoara fica em qual estado?|Ceará|Bahia|Maranhão|Alagoas
Qual feijão é a base do acarajé?|Feijão-fradinho|Feijão-preto|Feijão-carioca|Feijão-branco
Quem proclamou a República?|Marechal Deodoro|Dom Pedro II|Getúlio Vargas|Tiradentes
Qual foi a primeira capital do Brasil?|Salvador|Rio de Janeiro|São Paulo|Recife
Qual é a capital do Acre?|Rio Branco|Porto Velho|Boa Vista|Macapá
Em que ano Brasília foi inaugurada?|1960|1950|1955|1970
Que bioma existe apenas no Brasil?|Caatinga|Pampa|Amazônia|Pantanal
Que animal aparece na nota de 50 reais?|Onça-pintada|Garoupa|Arara|Mico-leão-dourado`,
'Mundo':`Qual é a capital da Austrália?|Camberra|Sydney|Melbourne|Perth
Qual é a capital do Canadá?|Ottawa|Toronto|Montreal|Vancouver
Qual é a moeda do Japão?|Iene|Yuan|Won|Rúpia
Qual rio passa por Londres?|Tâmisa|Sena|Danúbio|Reno
Em que país fica Machu Picchu?|Peru|Bolívia|México|Chile
Qual é a maior ilha do mundo?|Groenlândia|Madagascar|Nova Guiné|Bornéu
Qual destes países não faz fronteira com o Brasil?|Chile|Peru|Suriname|Colômbia
Qual é a capital da Turquia?|Ancara|Istambul|Esmirna|Atenas
Em que país ficam as pirâmides de Gizé?|Egito|Marrocos|Sudão|México
Qual é o menor país do mundo?|Vaticano|Mônaco|Malta|San Marino
Qual é o maior país do mundo em área?|Rússia|Canadá|China|Estados Unidos
Qual é a montanha mais alta do mundo acima do nível do mar?|Everest|K2|Aconcágua|Kilimanjaro
Que idioma é o mais falado em Angola?|Português|Francês|Inglês|Espanhol
Em que cidade fica o Coliseu?|Roma|Atenas|Milão|Florença
Em que continente fica o deserto do Saara?|África|Ásia|Oceania|América
Qual é a capital da Nova Zelândia?|Wellington|Auckland|Christchurch|Queenstown`,
'Ciência':`Qual planeta fica mais perto do Sol?|Mercúrio|Vênus|Marte|Terra
Au é o símbolo químico de qual elemento?|Ouro|Prata|Alumínio|Cobre
Quantos minutos tem um dia?|1.440|1.240|2.400|3.600
Qual é a raiz quadrada de 144?|12|14|11|16
Qual gás é o mais abundante no ar?|Nitrogênio|Oxigênio|Gás carbônico|Argônio
Qual é o osso mais longo do corpo humano?|Fêmur|Tíbia|Úmero|Costela
Qual é o maior planeta do Sistema Solar?|Júpiter|Saturno|Netuno|Terra
Qual é o maior órgão do corpo humano?|Pele|Fígado|Pulmão|Cérebro
Quem propôs a teoria da relatividade?|Albert Einstein|Isaac Newton|Galileu Galilei|Marie Curie
Quantos lados tem um heptágono?|Sete|Seis|Oito|Nove
Que vitamina a pele produz com a ajuda do sol?|Vitamina D|Vitamina C|Vitamina A|Vitamina B12
Quantas pernas tem uma aranha?|Oito|Seis|Dez|Doze
Qual é a fórmula da água?|H₂O|CO₂|O₂|NaCl
Qual é o único metal líquido à temperatura ambiente nesta lista?|Mercúrio|Chumbo|Zinco|Estanho
Quem foi a primeira pessoa a ir ao espaço?|Iuri Gagarin|Neil Armstrong|Buzz Aldrin|Valentina Tereshkova
Quanto é 15% de 200?|30|15|20|35`,
'Arte e música':`Quem escreveu “Dom Casmurro”?|Machado de Assis|José de Alencar|Jorge Amado|Graciliano Ramos
Quem compôs “Garota de Ipanema”?|Tom Jobim e Vinicius de Moraes|Caetano Veloso e Gilberto Gil|Roberto e Erasmo Carlos|Chico Buarque e Edu Lobo
Quem pintou o “Abaporu”?|Tarsila do Amaral|Anita Malfatti|Candido Portinari|Di Cavalcanti
Quem escreveu “Grande Sertão: Veredas”?|Guimarães Rosa|Euclides da Cunha|Clarice Lispector|Rachel de Queiroz
Quantas cordas tem um violão comum?|Seis|Quatro|Cinco|Oito
Qual instrumento tem teclas, pedais e cordas?|Piano|Acordeão|Harpa|Violino
Quem pintou a “Mona Lisa”?|Leonardo da Vinci|Michelangelo|Rafael|Van Gogh
Quem criou a Turma da Mônica?|Mauricio de Sousa|Ziraldo|Monteiro Lobato|Laerte
Quem escreveu “Romeu e Julieta”?|William Shakespeare|Charles Dickens|Oscar Wilde|Miguel de Cervantes
Quem é conhecido como o Rei do Baião?|Luiz Gonzaga|Dominguinhos|Jackson do Pandeiro|Alceu Valença
Quem escreveu “A Hora da Estrela”?|Clarice Lispector|Cecília Meireles|Lygia Fagundes Telles|Cora Coralina
De que cidade inglesa eram os Beatles?|Liverpool|Londres|Manchester|Birmingham
Quem criou o “Menino Maluquinho”?|Ziraldo|Mauricio de Sousa|Ruth Rocha|Pedro Bandeira
Quem pintou “A Noite Estrelada”?|Vincent van Gogh|Claude Monet|Pablo Picasso|Salvador Dalí
Quem compôs a “Nona Sinfonia” com a “Ode à Alegria”?|Beethoven|Mozart|Bach|Chopin
Em que cidade fica o museu do Louvre?|Paris|Londres|Madri|Roma`,
'Esporte':`Em que ano o Brasil ganhou a primeira Copa do Mundo masculina?|1958|1950|1962|1970
Qual país sediou a primeira Copa do Mundo masculina?|Uruguai|Brasil|Itália|França
Quantos jogadores tem cada time no vôlei de praia?|Dois|Três|Quatro|Seis
Quantos pontos vale uma cesta de trás da linha de três no basquete?|Três|Dois|Um|Quatro
Quantos anéis tem o símbolo olímpico?|Cinco|Quatro|Seis|Sete
Em que cidade foram as Olimpíadas de 2016?|Rio de Janeiro|Londres|Tóquio|Pequim
Quantos jogadores de cada time ficam em quadra no vôlei tradicional?|Seis|Cinco|Sete|Oito
Que cidade sediou os primeiros Jogos Olímpicos modernos, em 1896?|Atenas|Paris|Londres|Roma
Em que esporte Ayrton Senna foi tricampeão mundial?|Fórmula 1|Motovelocidade|Rali|Kart
Quantos jogadores de linha tem um time de futsal em quadra?|Quatro|Cinco|Seis|Três
Que distância aproximada tem uma maratona?|42 km|21 km|50 km|35 km
Quantas Copas do Mundo Pelé ganhou como jogador?|Três|Duas|Quatro|Uma
Em que esporte existe o movimento chamado “ippon”?|Judô|Boxe|Esgrima|Capoeira
Que peça de xadrez anda em L?|Cavalo|Bispo|Torre|Peão
Quantas casas tem um tabuleiro de xadrez?|64|100|81|49
Qual estilo de nado é, em geral, o mais rápido?|Crawl|Peito|Costas|Borboleta`}).flatMap(([c,t])=>t.split('\n').map(l=>[c,...l.split('|')]));
const MIMICAS={
 'Na praia':'passar protetor solar|surfar|vender picolé|pisar em areia quente|fugir de um siri|montar um guarda-sol|jogar frescobol|levar um caldo|abrir um coco|dormir na rede|pescar|andar de caiaque|tirar areia da roupa|entrar na água gelada|fazer castelo de areia|mergulhar|ser queimado por água-viva|encher uma boia|gaivota roubando comida|perder o biquíni no mar|andar de banana boat|tomar banho de chuveirão|jogar vôlei de praia|boiar'.split('|'),
 'Ações':'tirar selfie|trocar fralda|lavar louça|matar mosquito|fritar pastel|cortar cebola|escovar os dentes|perder o celular|espirrar|levar um choque|andar a cavalo|pular corda|tocar bateria|tocar sanfona|dançar forró|dançar balé|pedir em casamento|assistir a filme de terror|passar roupa|empurrar um carro|montar barraca|soprar velinhas|procurar os óculos|pentear o cabelo|comer macarrão|andar no ônibus lotado|abrir a porta com as mãos cheias|acordar atrasado|fazer baliza|chorar vendo novela|trocar lâmpada|fazer churrasco|estacionar moto|dividir a conta'.split('|'),
 'Bichos':'tubarão|caranguejo|pinguim|macaco|galinha|elefante|sapo|canguru|gato bravo|cachorro molhado|cobra|girafa|tartaruga|pavão|bicho-preguiça|mosquito|polvo|cavalo|formiga|borboleta|coruja|touro|pato|baleia'.split('|'),
 'Profissões':'bailarina|goleiro|garçom|dentista|cabeleireiro|bombeiro|maestro|astronauta|mágico|juiz de futebol|motorista de ônibus|salva-vidas|pintor|padeiro|fotógrafo|DJ|professora|carteiro|cirurgião|palhaço|pedreiro|locutor de rodeio|modelo de passarela|motoboy'.split('|')};
const SEGREDOS=Object.entries({
 'Praia':'guarda-sol|coco|biquíni|castelo de areia|prancha|canga|picolé|siri|salva-vidas|protetor solar|boia|concha|água-viva|quiosque|chinelo|óculos de sol',
 'Comida':'pizza|feijoada|brigadeiro|sushi|pastel|lasanha|churrasco|pipoca|açaí|coxinha|sorvete|panqueca|hambúrguer|tapioca|pão de queijo|salada',
 'Lugar':'aeroporto|cinema|escola|hospital|academia|supermercado|zoológico|padaria|igreja|circo|estádio|biblioteca|elevador|fazenda|farmácia|rodoviária',
 'Animal':'cachorro|girafa|golfinho|galinha|tubarão|capivara|morcego|formiga|leão|tartaruga|papagaio|coelho|cobra|vaca|pinguim|sapo',
 'Profissão':'médico|piloto|cozinheiro|professor|cantor|policial|dentista|jardineiro|fotógrafo|carteiro|ator|pedreiro|advogado|bombeiro|garçom|astronauta',
 'Em casa':'geladeira|travesseiro|chuveiro|televisão|tapete|vassoura|espelho|ventilador|panela|sofá|janela|escova de dentes|micro-ondas|cortina|abajur|liquidificador',
 'Lazer':'futebol|karaokê|videogame|baralho|pescaria|ioga|carnaval|show|trilha|dominó|leitura|dança|festa junina|natação|pintura|acampamento'}).flatMap(([c,l])=>l.split('|').map((p,i,a)=>[c,p,a]));
const TEMAS={'Praia':'areia concha barraca prancha coqueiro maresia sunga picolé quiosque onda farol gaivota rede canoa biquíni chinelo','Frutas':'banana abacaxi manga caju goiaba melancia uva mamão limão laranja pitanga acerola morango jabuticaba coco kiwi','No fundo do mar':'polvo baleia siri lula tubarão golfinho coral ostra camarão raia moreia atum sardinha alga foca lagosta','Festa junina':'fogueira milho quadrilha forró canjica balão sanfona pamonha bandeira quentão pipoca chapéu noiva paçoca','Cidades':'Recife Natal Santos Manaus Olinda Paraty Belém Maceió Cuiabá Goiânia Vitória Curitiba Palmas Teresina','Mala de viagem':'toalha chinelo escova pijama óculos boné carregador casaco meia livro shorts camiseta remédio vestido','Música':'violão samba pandeiro flauta refrão cavaco baixo piano maracatu frevo choro bateria coral melodia','Cozinha':'panela colher forno tempero alho cebola faca prato fogão avental peneira arroz azeite farinha'};
