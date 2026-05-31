function simular() {
  // =========================
  // ELEMENTOS DA INTERFACE (UI)
  // =========================
  const iaBox = document.getElementById("iaBox");
  const iaTexto = document.querySelector(".ia-header");
  const iaDicas = document.getElementById("iaDicas");

  // Elementos gráficos da maquete da casa e cenário
  const cenaVisual = document.getElementById("cena");
  const solVisual = document.querySelector(".sol");
  const paredeVisual = document.querySelector(".parede");
  const telhadoVisual = document.querySelector(".telhado");
  const janelasVisuais = document.querySelectorAll(".janela");
  const listaArvoresVisuais = document.querySelectorAll("#containerArvores .arvore");

  // =========================
  // CAPTURA DOS INPUTS
  // =========================
  let tempExterna = Number(document.getElementById("tempExterna").value) || 30;
  const periodoDia = document.getElementById("periodoDia") ? document.getElementById("periodoDia").value : "dia"; // Captura Dia/Noite
  const telhadoTipo = document.getElementById("telhadoTipo").value;
  const material = document.getElementById("material").value;
  const isolamento = document.getElementById("isolamento").value;
  const qntArvores = Number(document.getElementById("arvores").value) || 0;
  const qntJanelas = Number(document.getElementById("janelas").value) || 2;
  const corCasa = document.getElementById("corCasa").value || "#f5deb3";

  // Inputs de Equipamentos Elétricos
  const potenciaAC = Number(document.getElementById("ac").value) || 0;
  const potenciaVentilador = Number(document.getElementById("ventilador").value) || 0;
  const qntLampadas = Number(document.getElementById("lampadas").value) || 0;

  // Modificação física baseada no período: a temperatura cai 5°C à noite naturalmente
  if (periodoDia === "noite") {
    tempExterna = tempExterna - 5;
  }

  // =========================
  // MODIFICAÇÕES VISUAIS EM TEMPO REAL
  // =========================
  
  // 1. Mudança de Céu e Astro (Dia vs Noite)
  if (cenaVisual && solVisual) {
    if (periodoDia === "noite") {
      cenaVisual.style.background = "linear-gradient(to bottom, #0d1b2a 0%, #1b263b 55%, #143617 55%, #0b1f10 100%)";
      solVisual.innerHTML = "🌙";
      solVisual.style.filter = "drop-shadow(0 0 18px rgba(255, 255, 255, 0.9))";
    } else {
      cenaVisual.style.background = "linear-gradient(to bottom, #7cd1ff 0%, #bceeff 55%, #a1db97 55%, #76cc68 100%)";
      solVisual.innerHTML = "☀️";
      solVisual.style.filter = "drop-shadow(0 0 20px rgba(255, 220, 50, 0.8))";
    }
  }

  // 2. Atualizar cor das paredes
  if (paredeVisual) paredeVisual.style.background = corCasa;

  // 3. Atualizar cor do telhado
  if (telhadoVisual) {
    const coresTelhado = {
      metal: "#777777",
      ceramica: "#8b2500",
      verde: "#2e8b57",
      concreto: "#666666"
    };
    telhadoVisual.style.background = coresTelhado[telhadoTipo] || "#8b2500";
  }

  // 4. Controle de Iluminação Interna das Janelas (Acendem à noite se houver lâmpadas ligadas)
  janelasVisuais.forEach(janela => {
    if (periodoDia === "noite" && qntLampadas > 0) {
      janela.style.background = "linear-gradient(135deg, #ffe066, #f5b041)";
      janela.style.boxShadow = "0 0 15px rgba(255, 224, 102, 0.7), inset 0 0 5px rgba(255,255,255,0.8)";
      janela.style.borderColor = "#ffffff";
    } else {
      janela.style.background = "linear-gradient(135deg, #aaddff, #ecf7ff)";
      janela.style.boxShadow = "0 4px 10px rgba(0,0,0,0.15), inset 0 0 8px rgba(0,150,255,0.2)";
      janela.style.borderColor = "#ffffff";
    }
  });

  // 5. Renderização Dinâmica de Árvores na Tela
  listaArvoresVisuais.forEach((arvore, index) => {
    if (index < qntArvores) {
      arvore.classList.add("ativa");
    } else {
      arvore.classList.remove("ativa");
    }
  });

  // =========================
  // CÁLCULO DA TEMPERATURA INTERNA (CALIBRADO PARA O PIAUÍ)
  // =========================
  let tempInterna = tempExterna;

  // Influência dos Materiais estruturais (Concreto no Piauí retém calor a noite toda)
  if (material === "madeira") tempInterna -= 2; 
  if (material === "tijolo") tempInterna += 1;
  if (material === "concreto") tempInterna += 4; // Punição maior por retenção de calor

  // Influência do Telhado (Telhado de metal no Piauí é quase uma churrasqueira)
  if (telhadoTipo === "metal") tempInterna += 9; // Subiu devido à radiação extrema
  if (telhadoTipo === "ceramica") tempInterna -= 1;
  if (telhadoTipo === "verde") tempInterna -= 7; // Telhado verde vira um herói aqui (-7°C)

  // Influência do Isolamento (Crucial para segurar o calor de fora)
  if (isolamento === "alto") tempInterna -= 6;
  if (isolamento === "medio") tempInterna -= 2;
  if (isolamento === "baixo") tempInterna += 5;

// Influência de Janelas e Elementos Naturais externos
  //Mais janelas ajudam a dissipar o calor (-0.8°C por janela)
  tempInterna -= qntJanelas * 0.8; 
  tempInterna -= qntArvores * 1.5; // Árvores reduzem muito o calor!

  // Climatização ativa
  if (potenciaAC > 0) tempInterna -= (potenciaAC * 1.4); // Ar-condicionado precisa trabalhar mais duro
  if (potenciaVentilador > 0) tempInterna -= (potenciaVentilador * 0.3); // Ventilador às vezes só roda o vento quente

  // Lâmpadas ligadas geram calor residual
  tempInterna += qntLampadas * 0.2;

  // Garantia de segurança térmica mínima lógica
  if (tempInterna < 15) tempInterna = 15;

  // =========================
  // CÁLCULO REAL DE CONSUMO ENERGÉTICO
  // =========================
  let consumoAC = potenciaAC * 8.5; 
  let consumoVentilador = potenciaVentilador * 2.0;
  let consumoLampadas = qntLampadas * 0.4;

  let consumoTotal = consumoAC + consumoVentilador + consumoLampadas;
  let custoEnergia = consumoTotal * 0.45; 

  // Cálculo de Eficiência
  let eficiencia = 100 - (consumoTotal * 0.8);
  if (eficiencia < 0) eficiencia = 0;
  if (eficiencia > 100) eficiencia = 100;

  // =========================
  // STATUS DE HUMOR E COGNIÇÃO DE SAÚDE
  // =========================
  let humor = "";
  let alertaSaude = "";

  // Validação biológica dos limites de temperatura para a saúde humana
  if (tempInterna >= 45) {
    humor = "💀 INABITÁVEL (Risco de Morte)";
    alertaSaude = "🚨 CRÍTICO: Calor extremo! Risco iminente de insolação e choque térmico.";
  } else if (tempInterna >= 36) {
    humor = "🥵 EXTREMAMENTE QUENTE";
    alertaSaude = "⚠️ Alerta: Ambiente perigoso para idosos e pets. Risco de desidratação severa.";
  } else if (tempInterna > 28) {
    humor = "😟 DESCONFORTÁVEL (Abafado)";
    alertaSaude = "Estresse térmico leve. Redução de produtividade e distúrbios do sono.";
  } else if (tempInterna >= 20 && tempInterna <= 26) {
    humor = "😄 CONFORTO IDEAL 🌱";
    alertaSaude = "Zona de conforto térmico perfeita para o corpo humano.";
  } else if (tempInterna < 20) {
    humor = "🥶 FRIO";
    alertaSaude = "Ambiente excessivamente frio. Requer agasalhos.";
  }

  // =========================
  // RELATÓRIO MATEMÁTICO E BARRA VISUAL
  // =========================
  const resultadoTexto = document.getElementById("resultadoTexto");
  const containerBarra = document.getElementById("containerBarra");
  const barraEficiencia = document.getElementById("barraEficiencia");

  if (resultadoTexto && containerBarra && barraEficiencia) {
    // Exibe o container da barra de progresso
    containerBarra.style.display = "block";
    
    // Atualiza os dados textuais incluindo a nova métrica de saúde
    resultadoTexto.innerHTML = `
      🌡️ Temperatura interna: <b style="color: ${tempInterna >= 36 ? '#ff3b3b' : 'inherit'}">${tempInterna.toFixed(1)}°C</b> (Externa: ${tempExterna.toFixed(1)}°C)<br>
      🩺 Impacto à saúde: <b style="color: ${tempInterna >= 36 ? '#ff3b3b' : 'inherit'}">${alertaSaude}</b><br>
      ⚡ Consumo de energia: <b>${consumoTotal.toFixed(1)} kW</b><br>
      💸 Custo estimado: <b>${custoEnergia.toFixed(2)} créditos</b><br>
      📊 Eficiência do projeto: <b>${eficiencia.toFixed(0)}%</b><br>
      🤖 Status da rede: <b>${humor}</b>
    `;

    // Atualiza a largura da barra dinamicamente com base na eficiência
    barraEficiencia.style.width = `${eficiencia}%`;

    // Se a casa estiver perigosamente quente ou muito ineficiente, a barra força a cor vermelha de perigo
    if (tempInterna >= 36 || eficiencia < 30) {
      barraEficiencia.style.backgroundColor = "#ff3b3b"; // Vermelho Crítico/Perigo
    } else if (eficiencia > 75 && tempInterna <= 27) {
      barraEficiencia.style.backgroundColor = "#2E8B57"; // Verde Seguro/Eficiente
    } else {
      barraEficiencia.style.backgroundColor = "#ffcc00"; // Amarelo Moderado
    }
  }

  // =========================
  // INTELIGÊNCIA ARTIFICIAL: ANÁLISE E DICAS (PIAUIZADO ☀️)
  // =========================
  let falaIA = "";
  let dicasIA = [];

  // Primeiro critério absoluto: Saúde térmica por conta do calor extremo do PI
  if (tempInterna >= 45) {
    falaIA = "🚨 CLIMA AI: Vixe! Nem o rorô de Teresina salva. Sua casa virou uma estufa térmica!";
    dicasIA = [
      "Apague esse fogo! Telhado de metal no calor do Piauí age como uma churrasqueira. Mude urgentemente para Telhado Verde 🌱 ou Cerâmica.",
      "Paredes de concreto puro retêm o calor do sol o dia inteirinho e cozinham o ambiente à noite. Considere materiais menos densos.",
      "Plante oitizeiros ou mangueiras! Árvores são barreiras de isolamento térmico obrigatórias na nossa região.",
      "Com essa estrutura, seu bolso vai quebrar tentando manter o Ar-Condicionado ligado no talo."
    ];
  } else if (tempInterna >= 36) {
    falaIA = "🤖 CLIMA AI: Alerta de B-R-O Bró! Temperatura interna perigosa.";
    dicasIA = [
      "O calor lá fora está castigando. Se estiver de noite, desligue os aparelhos e escancare as janelas para aproveitar qualquer brisa.",
      "O isolamento térmico atual está deixando o mormaço entrar muito fácil. Suba o nível de isolamento para 'Alto'.",
      "Janelas demais sem sombra ao redor deixam a radiação solar entrar direto. Adicione árvores para criar barreiras naturais."
    ];
  } 
  // Segundo critério secundário: Eficiência e Gastos se a temperatura estiver tolerável
  else if (consumoTotal > 50) {
    falaIA = "🤖 CLIMA AI: Conforto garantido, mas a conta de luz vai vir um absurdo!";
    dicasIA = [
      "Sua casa está fresca, mas você está dependendo 100% de climatização artificial cara.",
      "Substitua sua cobertura por um Telhado Verde 🌱. Ele reduz drasticamente a temperatura sem gastar um centavo de energia.",
      "Use cores claras na pintura externa para refletir o sol forte e diminuir o esforço do Ar-Condicionado."
    ];
  } else if (consumoTotal > 20) {
    falaIA = "🤖 CLIMA AI: Configuração equilibrada para o clima piauiense.";
    dicasIA = [
      periodoDia === "noite" ? "A noite refrescou um pouco! Dá para desligar o AC, ligar o ventilador e abrir as janelas." : "Projeto bem balanceado. A ventilação natural está ajudando a segurar os gastos de luz durante o dia.",
      "Lembre-se de apagar as lâmpadas dos cômodos vazios para evitar calor residual desnecessário."
    ];
  } else {
    falaIA = "🤖 CLIMA AI: Rapaz, um oásis sustentável em pleno Nordeste! Nota 10.";
    dicasIA = [
      "Excelente uso da arquitetura bioclimática! Engenharia perfeita para o nosso estado.",
      "Sua dependência de climatização artificial é quase zero. Conforto térmico natural e econômico.",
      "Esse projeto é um exemplo real de como construir de forma inteligente e ecológica!"
    ];
  }

  // Injetar os feedbacks traduzidos na tela junto do humor do sistema
  if (iaTexto) iaTexto.innerHTML = `${falaIA} | ${humor}`;
  
  if (iaDicas) {
    iaDicas.innerHTML = `
      <ul>
        ${dicasIA.map(dica => `<li>${dica}</li>`).join("")}
      </ul>
    `;
  }

  // =========================
  // DINÂMICA VISUAL DA CAIXA DA IA (Cores baseadas no perigo piauiense)
  // =========================
  if (iaBox) {
    if (tempInterna >= 36) {
      // Perigo Biológico: Fundo vermelho escuro/terracota de alerta de insolação
      iaBox.style.background = "linear-gradient(135deg, #3a0d0d, #220505)";
      iaBox.style.border = "2px dashed #ff3b3b";
    } else if (consumoTotal > 50) {
      // Gasto excessivo: Cinza escuro/cyber com borda amarela de atenção financeira
      iaBox.style.background = "linear-gradient(135deg, #111111, #1f1f1f)";
      iaBox.style.border = "1px solid #ffcc00";
    } else {
      // Tudo Perfeito: Verde mata fechada, estável e ecológico
      iaBox.style.background = "linear-gradient(135deg, #0a2f22, #0f4431)";
      iaBox.style.border = "none";
    }
  }
}

// Inicialização automática única e estável fora do escopo da função
window.onload = function() {
  simular();
};