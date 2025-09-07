class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedosPorAnimal = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    const animaisValidos = Object.keys(brinquedosPorAnimal);
    const todosBrinquedosValidos = Array.from(
      new Set(Object.values(brinquedosPorAnimal).flatMap(a => a.brinquedos))
    );

    const listaAnimais = ordemAnimais.split(",").map(a => a.trim());
    const pessoa1Brinquedos = brinquedosPessoa1.split(",").map(b => b.trim());
    const pessoa2Brinquedos = brinquedosPessoa2.split(",").map(b => b.trim());

    const resultado = {
      lista: null,
      erro: null,
    };
    
    // Regras de validação
    const temDuplicado = (arr) => new Set(arr).size !== arr.length;
    
    // Validar Brinquedos
    if (!pessoa1Brinquedos.every(b => todosBrinquedosValidos.includes(b)) ||
        !pessoa2Brinquedos.every(b => todosBrinquedosValidos.includes(b))) {
      resultado.erro = "Brinquedo inválido";
      return resultado;
    }
    if (temDuplicado(pessoa1Brinquedos) || temDuplicado(pessoa2Brinquedos)) {
      resultado.erro = "Brinquedo duplicado";
      return resultado;
    }

    // Validar Animais
    if (!listaAnimais.every(a => animaisValidos.includes(a))) {
      resultado.erro = "Animal inválido";
      return resultado;
    }
    if (temDuplicado(listaAnimais)) {
      resultado.erro = "Animal inválido";
      return resultado;
    }

    // Função auxiliar para verificar subsequência com ordem (Regra 1 e 2)
    const eSubesquencia = (mainArr, subArr) => {
      let i = 0;
      let j = 0;
      while (i < mainArr.length && j < subArr.length) {
        if (mainArr[i] === subArr[j]) {
          j++;
        }
        i++;
      }
      return j === subArr.length;
    };
    
    // Contadores para a Regra 5
    const adocoes = {};
    const adotados = { 'pessoa 1': 0, 'pessoa 2': 0 };

    // Ordena os animais em ordem alfabética para a saída final
    const animaisParaProcessar = [...listaAnimais].sort();

    for (const animal of animaisParaProcessar) {
      const { tipo, brinquedos } = brinquedosPorAnimal[animal];

      let pessoa1PodeAdotar = false;
      let pessoa2PodeAdotar = false;
      
      const p1PossuiTodosBrinquedos = brinquedos.every(b => pessoa1Brinquedos.includes(b));
      const p2PossuiTodosBrinquedos = brinquedos.every(b => pessoa2Brinquedos.includes(b));
      
      // Regra 6: Exceção para Loco
      if (animal === "Loco" && listaAnimais.length > 1) {
        pessoa1PodeAdotar = p1PossuiTodosBrinquedos;
        pessoa2PodeAdotar = p2PossuiTodosBrinquedos;
      } else {
        // Regras 1 e 2: Lógica padrão de subsequência
        pessoa1PodeAdotar = eSubesquencia(pessoa1Brinquedos, brinquedos);
        pessoa2PodeAdotar = eSubesquencia(pessoa2Brinquedos, brinquedos);
      }
      
      // Regra 4: Desempate
      if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
        adocoes[animal] = "abrigo";
      } else if (pessoa2PodeAdotar) {
        if (adotados['pessoa 2'] < 3) {
            adocoes[animal] = "pessoa 2";
            adotados['pessoa 2']++;
        } else {
            adocoes[animal] = "abrigo";
        }
      } else if (pessoa1PodeAdotar) {
        if (adotados['pessoa 1'] < 3) {
            adocoes[animal] = "pessoa 1";
            adotados['pessoa 1']++;
        } else {
            adocoes[animal] = "abrigo";
        }
      } else {
        adocoes[animal] = "abrigo";
      }
    }
    
    resultado.lista = animaisParaProcessar.map(animal => `${animal} - ${adocoes[animal]}`);
    return resultado;
  }
}

export { AbrigoAnimais as AbrigoAnimais };