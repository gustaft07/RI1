const capitaoAmerica = {
    nome: 'Steve Rogers',
    codinome: 'Capitão América',
    armaPrincipal: 'Escudo de Vibranium',
    armaSecundaria: '',
    velocidade: 85,
    forca: 75,
    resistencia: 80,
}

const homemdeFerro = {
    nome: 'Anthony Stark',
    codinome: 'Homem de Ferro',
    armaPrincipal: 'Repulsores',
    armaSecundaria: 'Misseis',
    velocidade: 90,
    forca: 85,
    resistencia: 85,
}

const hulk = {
    nome: 'Bruce Banner',
    codinome: 'Hulk',
    armaPrincipal: 'Soco',
    armaSecundaria: '',
    velocidade: 80,
    forca: 100,
    resistencia: 95,
}

const gaviaoArqueiro = {
    nome: 'Clint Barton',
    codinome: 'Gavião Arqueiro',
    armaPrincipal: 'Arco e Flecha',
    armaSecundaria: 'Bastão',
    velocidade: 85,
    forca: 70,
    resistencia: 70,
}

const thor = {
    nome: 'Thor Odinson',
    codinome: 'Thor',
    armaPrincipal: 'Mjolnir',
    armaSecundaria: '',
    velocidade: 90,
    forca: 90,
    resistencia: 95,
}

const viuvaNegra = {
    nome: 'Natasha Romanoff',
    codinome: 'Viuva Negra',
    armaPrincipal: 'Bastões',
    armaSecundaria: 'Pistolas',
    velocidade: 85,
    forca: 70,
    resistencia: 70,
}

const thanos = {
    nome: 'Thanos',
    codinome: 'Tita Louco',
    armaPrincipal: 'Manopla do Infinito',
    armaSecundaria: '',
    velocidade: 90,
    forca: 100,
    resistencia: 100,
 
}  

function desc(personagem) {
        return 'Nome do Personagem:' + this.nome + '\n'
            + 'Codinome do Personagem:' + this.codinome + '\n'
            + 'Arma Principal:' + this.armaPrincipal + '\n'
            + 'Arma Secundaria:' + this.armaSecundaria + '\n'
            + 'Nivel de Velocidade' + this.velocidade + '\n'
            + 'Nivel de Força' + this.forca + '\n'
            + 'Nivel de Resistencia' + this.resistencia 
}

const personagens = [
    capitaoAmerica,
    homemdeFerro,
    hulk,
    gaviaoArqueiro,
    thor,
    viuvaNegra,
    thanos
];

function comparar(p1, p2) {
    console.log(`\n--- COMPARAÇÃO: ${p1.codinome} VS ${p2.codinome} ---`);

    const atributos = ['velocidade', 'forca', 'resistencia'];
    let vitoriasP1 = 0;
    let vitoriasP2 = 0;

    atributos.forEach(attr => {
        const val1 = p1[attr];
        const val2 = p2[attr];
        const nomeAttr = attr.toUpperCase();

        if (val1 > val2) {
            console.log(`[${nomeAttr}] Vencedor: ${p1.codinome} (${val1} vs ${val2})`);
            vitoriasP1++;
        } else if (val2 > val1) {
            console.log(`[${nomeAttr}] Vencedor: ${p2.codinome} (${val2} vs ${val1})`);
            vitoriasP2++;
        } else {
            console.log(`[${nomeAttr}] Empate (${val1})`);
        }
    });

    if (vitoriasP1 > vitoriasP2) {
        console.log(`=> Vencedor Geral: ${p1.codinome}`);
    } else if (vitoriasP2 > vitoriasP1) {
        console.log(`=> Vencedor Geral: ${p2.codinome}`);
    } else {
        console.log(`=> Resultado: Empate técnico`);
    }
}

// Executa a comparação entre todas as duplas possíveis
for (let i = 0; i < personagens.length; i++) {
    for (let j = i + 1; j < personagens.length; j++) {
        comparar(personagens[i], personagens[j]);
    }
}