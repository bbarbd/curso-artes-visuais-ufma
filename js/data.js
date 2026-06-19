(function () {
  const driveImage = (url, size = 1200) => {
    if (!url) return "";
    const match = url.match(/\/d\/([^/]+)/);
    return match ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w${size}` : url;
  };

  const data = {
    course: {
      name: "Licenciatura em Artes Visuais UFMA",
      eyebrow: "ARTES VISUAIS | UFMA",
      tagline: "Formação estética e pedagógica para transformar o olhar e a sociedade.",
      description: [
        "A Licenciatura em Artes Visuais da UFMA oferece uma formação estética e pedagógica voltada para transformar o olhar e a sociedade. Aqui sua sensibilidade artística ganha técnica e propósito educacional com uma proposta curricular que equilibra teoria e prática, experiência cultural e pesquisa acadêmica.",
        "O egresso desenvolve competências fundamentais para a docência, incluindo o domínio de processos pedagógicos e metodologias de ensino específicas das artes, além de ferramentas técnicas para a produção, mediação e fruição artística. Com uma compreensão crítica da história da arte e das linguagens visuais, o profissional é capacitado a atuar como agente de transformação social, apto a socializar conhecimentos estéticos e intelectuais em diversos contextos.",
        "A formação habilita o licenciado prioritariamente para a docência em Artes Visuais na educação básica (infantil, fundamental e médio) em redes públicas e privadas. Além da sala de aula, o campo de atuação estende-se a instituições como museus, galerias, centros culturais e secretarias de cultura, onde o profissional pode exercer funções de pesquisador, produtor, agente cultural e gestor na área de artes."
      ],
      graduateProfile: "Professor do ensino básico, artista, pesquisador e gestor cultural.",
      facts: [
        { label: "Período", value: "Matutino" },
        { label: "Vagas", value: "25", detail: "por semestre", number: 25 },
        { label: "Duração", value: "4", detail: "anos", number: 4 },
        { label: "Ingresso", value: "ENEM/SISU" },
        { label: "Carga horária total", value: "3.336h", number: 3336 }
      ]
    },

    history: {
      title: "Nossa história",
      subtitle: "Uma trajetória de tradição, resistência e inovação na educação visual maranhense.",
      paragraphs: [
        "A trajetória do ensino de arte na Universidade Federal do Maranhão (UFMA) é marcada por um processo contínuo de atualização e compromisso com a formação docente. A história do curso remonta à Licenciatura em Desenho e Plástica, reconhecida originalmente em 1977. Em 1981, essa graduação foi transformada no curso de Licenciatura em Educação Artística, que por décadas formou os profissionais de arte do nosso estado.",
        "Com o objetivo de atender às novas Diretrizes Curriculares Nacionais e elevar o padrão de qualidade acadêmica, o curso passou por uma profunda reformulação em 2010, assumindo a nomenclatura de Licenciatura em Artes Visuais. Esta mudança não foi apenas de nome, mas de identidade: o foco passou a ser a unidade entre a teoria estética e a prática de ateliê, preparando o professor para os desafios da contemporaneidade."
      ],
      milestones: [
        {
          year: "1977",
          title: "Reconhecimento da Licenciatura em Desenho e Plástica",
          description: "Reconhecimento da Licenciatura em Desenho e Plástica pelo Decreto nº 79.126/77."
        },
        {
          year: "1981",
          title: "Transição para Educação Artística",
          description: "Transição para o curso de Licenciatura em Educação Artística (Resolução nº 24/84-CONSUN)."
        },
        {
          year: "2010",
          title: "Criação da Licenciatura em Artes Visuais",
          description: "Criação oficial da Licenciatura em Artes Visuais (Resolução CONSUN nº 125/2010)."
        },
        {
          year: "2015-2018",
          title: "Implementação do currículo AV2",
          description: "Implementação do atual currículo (AV2), que equilibra a formação pedagógica com práticas de investigação em ateliês especializados de gravura, cerâmica, fotografia e mídias digitais."
        }
      ]
    },

    curriculum: {
      title: "Matriz curricular",
      subtitle: "O percurso onde a sensibilidade artística ganha forma, técnica e propósito educacional.",
      periods: [
        {
          period: "1º Período",
          courses: [
            "Fotografia",
            "Cerâmica",
            "Elementos da linguagem visual",
            "Fundamentos socioantropológicos da arte",
            "Metodologia do trabalho científico"
          ]
        },
        {
          period: "2º Período",
          courses: [
            "Cinema e vídeo",
            "História da arte I",
            "Gravura",
            "Didática",
            "Psicologia da educação"
          ]
        }
      ]
    },

    testimonials: [
      {
        name: "Carlos Vinícius Moreira de Brito Santos",
        role: "Egresso do curso",
        quote: "O curso me despertou para a pesquisa acadêmica, me auxiliou a encontrar um campo de estudo e me estimulou amadurecer a escrita.",
        photoLink: "https://drive.google.com/file/d/1J43D7Bstjkxn-geheQ4CHyOGxBZrcFY2/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1J43D7Bstjkxn-geheQ4CHyOGxBZrcFY2/view?usp=sharing")
      },
      {
        name: "Edi Bruzaca",
        role: "Egresso do curso",
        quote: "O curso de Artes Visuais me fez entender que minha arte vai muito além: ela educa, dialoga, provoca e cria caminhos. Mostrou-me que cada intervenção e oficina carrega potência, história e responsabilidade.",
        photoLink: "https://drive.google.com/file/d/19eLtBdvpIIEAAU9p8m_XKezWXM_qSe7Y/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/19eLtBdvpIIEAAU9p8m_XKezWXM_qSe7Y/view?usp=sharing")
      },
      {
        name: "Tons de Maria Viana Cardoso",
        role: "Egresse do curso",
        quote: "Honrando, sem romantizar o caminho, reconheço a importância da graduação em Artes Visuais, na UFMA, para a minha formação como arte/educadore. Acredito em uma arte/educação emancipatória, crítica, possível através de um devir sensível, poético, reflexivo. A graduação me permitiu experienciar parte do campo acadêmico artístico e suas contradições. Dessa forma, tive contato com divergências de pensamento e posicionamento, travei embates, nutriparcerias, conheci artistas e professores incríveis, e fiz bons amigos.",
        photoLink: "https://drive.google.com/file/d/1_T8GIP11SGPa48nF-nTxoRxjwaabKEPm/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1_T8GIP11SGPa48nF-nTxoRxjwaabKEPm/view?usp=sharing")
      },
      {
        name: "Valéria Eulina Pires Pereira",
        role: "Egressa do curso",
        quote: "O curso de Artes Visuais teve um papel fundamental na minha formação. Foi nesse espaço que comecei a desenvolver um olhar mais atento e sensível sobre as imagens e seus contextos. Essa experiência despertou meu interesse pela pesquisa e foi decisiva para que eu seguisse na pós-graduação.",
        photoLink: "https://drive.google.com/file/d/1Kh3zeaxzPs3HJn4r2CZ9P-dP5iUOBMhg/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1Kh3zeaxzPs3HJn4r2CZ9P-dP5iUOBMhg/view?usp=sharing")
      },
      {
        name: "Waldeir Brito",
        role: "Egressa do curso",
        quote: "O curso me ajudou a amadurecer a mente enquanto artista e pesquisador. Me ensinou métodos de pesquisa e principalmente a selecionar temas de para meus trabalhos artísticos e principalmente como transformá-los em educação. Eu não me preocupava tanto quanto esse peso educativo, mas depois de conhecer a realidade do ensino de artes no Brasil e a importância disso, meio que virou um objetivo desenvolver minha arte para fins educacionais também. Principalmente fazer com que o maranhense conheça um pouco das culturas que existem em seu território.",
        photoLink: "https://drive.google.com/file/d/1jKlCuj7fgvgSVm47_NczyVKbj-TY3tU4/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1jKlCuj7fgvgSVm47_NczyVKbj-TY3tU4/view?usp=sharing")
      },
      {
        name: "Wanessa Ellen Costa e Costa",
        role: "Egressa do curso",
        quote: "O curso de Artes Visuais foi fundamental para as transformações mais importantes da minha trajetória. Foi nele que sensibilizei meu olhar e redefini meus caminhos pessoais e profissionais. Foi também nesse percurso que tive a oportunidade de me compreender como artista-educadora-pesquisadora, o que me conduziu à docência e à minha trajetória acadêmica, onde sigo aprofundando meu compromisso com as Artes Visuais e compartilhando as experiências, sensibilidades e possibilidades que a arte pode proporcionar para outras pessoas.",
        photoLink: "https://drive.google.com/file/d/1Rwy0H_fiaTDPd91k5RV52roHdZsBx5KI/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1Rwy0H_fiaTDPd91k5RV52roHdZsBx5KI/view?usp=sharing")
      }
    ],

    teachers: [
      {
        name: "Alexandre de Albuquerque Mourão",
        degree: "Doutor em Psicologia do Desenvolvimento e Escolar",
        lattes: "http://lattes.cnpq.br/6894929434175661",
        photoLink: "https://drive.google.com/file/d/1luD1-JEbCcUR47e89McQMF5QvSFTXrpF/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1luD1-JEbCcUR47e89McQMF5QvSFTXrpF/view?usp=sharing"),
        bio: `Professor efetivo de Artes Visuais da Universidade Federal do Maranhão. Possui Doutorado em Psicologia pelo Programa de Pós-Graduação em Psicologia do Desenvolvimento e Escolar, da Universidade de Brasília com Licenciatura em Artes Visuais pelo IFCE. É Mestre em Educação pela Universidade Federal do Ceará, com uma investigação sobre Biopolítica e Estado de exceção. É graduado em Psicologia pela Universidade de Fortaleza e foi psicólogo clínico de 2010 a 2025. Foi Consultor, pelo Programa das Nações Unidas para o Desenvolvimento da ONU, Conselheiro para Assuntos de Estresse da Organizações das Nações Unidas (ONU) e Coordenador de Articulação Social e Ações Educativas da Comissão de Anistia, do Ministério da Justiça. Mais recentemente vem desenvolvendo uma pesquisa interdisciplinar sobre arte, ciência e tecnologia e as possibilidades do exercício da criatividade dentro da Universidade.`
      },
      {
        name: "Elisene Matos",
        degree: "Doutora em Ciências Sociais",
        lattes: "http://lattes.cnpq.br/7947326047449437",
        photoLink: "https://drive.google.com/file/d/1Nd1mtqfI3U8LvNjwc8U1M5JuKXuu0wU0/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1Nd1mtqfI3U8LvNjwc8U1M5JuKXuu0wU0/view?usp=sharing"),
        bio: `Graduação em Educação Artística pela Universidade Federal do Maranhão (2006), mestre e doutora em Ciências Sociais pela Universidade Federal do Maranhão, no Programa de Pós-Graduação em Ciências Sociais (2010;2019). Professora adjunta e pesquisadora da Universidade Federal do Maranhão, vinculada ao Departamento de Artes Visuais e ao Programa de Pós-Graduação ProfArtes. Coordenadora do curso de Artes Visuais EAD-DTED. Autora do livro "Cazumbas: pessoas e personagens do Bumba-meu-boi (2015). Teve sua tese, intitulada "Intérpretes da Cultura Popular e a produção de memórias no Maranhão", premiada pela FAPEMA, como melhor tese de 2019, na área de Ciências Humanas (2019).`
      },
      {
        name: "Frederico Fernando Souza Silva",
        degree: "Doutor em Artes Visuais",
        lattes: "http://lattes.cnpq.br/5144724170689435",
        photoLink: "https://drive.google.com/file/d/1iofoRVDK46sIJXMPnKutXnGwijjjsakA/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1iofoRVDK46sIJXMPnKutXnGwijjjsakA/view?usp=sharing"),
        bio: `Doutorado em História, Teoria e Crítica de Arte pela Escola de Comunicações e Artes da USP. Mestre em Educação, Arte e História da Cultura pela Universidade Presbiteriana Mackenzie, São Paulo-SP (2011). Membro do Grupo de Estudos ArteFotografia séculos XIX e XX (ECA/USP). Autor do livro "A Coleção Artur Azevedo" (Instituto Geia, 2014). Realiza pesquisas sobre os seguintes temas: História da arte e História da Crítica de arte no Brasil, Museus e Coleções. Pesquisador visitante no Programa de fomento à pesquisa do Museu de Arte de São Paulo Assis Chateaubriand - MASP (2016-2017).`
      },
      {
        name: "Isabel Mota Costa",
        degree: "Doutora em Educação Artística",
        lattes: "http://lattes.cnpq.br/0349787291410768",
        photoLink: "https://drive.google.com/file/d/1app-IUDaWkPd7ffBVWl3jT91oHeghbwk/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1app-IUDaWkPd7ffBVWl3jT91oHeghbwk/view?usp=sharing"),
        bio: `Possui Doutorado em Educação Artística pela Faculdade de Belas Artes da Universidades do Porto - FBAUP (2018) e mestrado em Multimeios pela Universidade Estadual de Campinas (1998), especialista em Arte/Educação pela Escola de Comunicação em Artes (USP), (1995) e Graduação em Educação Artística pela Universidade Federal do Maranhão (1993). Foi Coordenadora do curso de Licenciatura em Artes Visuais da Universidade Federal do Maranhão - UFMA. Atualmente é professora Adjunta. Tem experiência na área de Artes, com ênfase em Cultura Popular, atuando principalmente nos seguintes temas: arte/educação, arte, cultura popular, cultura erudita, educação patrimonial e arte popular.`
      },
      {
        name: "Jordana Falcão Tavares",
        degree: "Doutora em Arte e Cultura Visual",
        lattes: "http://lattes.cnpq.br/7668115661963834",
        photoLink: "https://drive.google.com/file/d/1-KWE9PctwLImiw72CQ0yQVtmCBB85tGg/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1-KWE9PctwLImiw72CQ0yQVtmCBB85tGg/view?usp=sharing"),
        bio: `Possui graduação em Comunicação Social Publicidade e Propaganda pela Universidade de Fortaleza (2002), graduação em licenciatura em artes visuais - Claretiano Centro Universitário (2022), mestrado em Arte e Cultura Visual pela Universidade Federal de Goiás (2010) e doutorado em Arte e Cultura Visual pela Universidade Federal de Goiás (2017). Atualmente é professora assistente da Universidade Federal do Maranhão. Tem experiência na área de arte e comunicação, atuando principalmente nos seguintes temas: publicidade, a-ponte para arte, goiânia, arte pública, artes visuais, licenciatura, ensino a distância, educação, cultura visual, pedagogia cultural, meme e grafite.`
      },
      {
        name: "Jose Marcelo do Espirito Santo",
        degree: "Mestre em Desenvolvimento Urbano",
        lattes: "http://lattes.cnpq.br/6373312107613706",
        photoLink: "https://drive.google.com/file/d/1lWDerILsTh8abp8Y9C8D8U5Z3lxOQDOG/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1lWDerILsTh8abp8Y9C8D8U5Z3lxOQDOG/view?usp=sharing"),
        bio: `Arquiteto Urbanista pela Faculdade de Arquitetura e Urbanismo da Universidade de São Paulo (FAUUSP 1987), Mestre em Desenvolvimento Urbano pela Universidade Federal de Pernambuco (UFPE 2006) e Doutorando no Programa de Pós-Graduação em História (PPGHIST) da Universidade Estadual do Maranhão (UEMA 2020). Professor Assistente no Departamento de Artes Visuais da Universidade Federal do Maranhão (UFMA). Tem experiência na área de Artes Visuais, com ênfase em História da Arte e da Arquitetura, Arte Pública e Arte Cemiterial e Planejamento Urbano e Urbanismo.`
      },
      {
        name: "Jose Murilo Moraes dos Santos",
        degree: "Doutor em História",
        lattes: "http://lattes.cnpq.br/2666184660193419",
        photoLink: "https://drive.google.com/file/d/1gTazMsP-agC_0UdnAR7eU4fsliKu02Rg/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1gTazMsP-agC_0UdnAR7eU4fsliKu02Rg/view?usp=sharing"),
        bio: `Professor do Departamento de Artes Visuais da Universidade Federal do Maranhão - UFMA. Mestre em Educação pela Universidade Federal do Maranhão. Doutor em História pela Universidade Federal do Maranhão (PPGHIS/CCH). Possui graduação em Educação Artística pela Universidade Federal do Maranhão (1985). Experiência na área de Artes, com ênfase em Cinema e Fotografia, atuando principalmente nos seguintes temas: campesinato no Maranhão, educação popular, etnografia, história e memória, história das lutas populares e sindicais. Nos anos 70, paralelo ao seu trabalho profissional como fotógrafo e cinegrafista em jornais e TV, participa do chamado movimento superoitista produzindo curtas independentes em película amadora super-oito, com as quais participa de festivais, mostras e debates em diferentes regiões do Brasil. Pesquisa principalmente temas voltados para a Cultura Popular; cinema engajado, educação popular, conflitos agrários, Imagem e memória. Durante toda a década de 1970 Participou ativamente de movimentos políticos (Movimento de Oposição pra valer, Comitê pela Anistia) e artísticos em São Luís (teatro, cinema, fotografia, artes plásticas). Foi um dos fundadores do Laboratório de Expressões Artísticas LABORARTE e participou do grupo no período. Entre 1972 a 1976 coordenando o Departamento de Fotografia e Cinema da entidade, na década seguinte trabalhou na Comissão Pastoral da Terra do Maranhão (CPT) e posteriormente, no Centro Ecumênico de Documentação e informação, atualmente instituto socioambiental, até início da década de 90 quando torna-se professer da UFMA.`
      },
      {
        name: "Larissa Lacerda Menendez",
        degree: "Doutora em Ciências Sociais",
        lattes: "http://lattes.cnpq.br/8070939322802687",
        photoLink: "https://drive.google.com/file/d/1-qxJqSZQ63GRweveUja3B1TOKtEuFdI_/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1-qxJqSZQ63GRweveUja3B1TOKtEuFdI_/view?usp=sharing"),
        bio: `Professora do departamento de Artes Visuais da Universidade Federal do Maranhão. Professora permanente do Programa de Pós-Graduação em Cultura e Sociedade da UFMA. Coordenadora Do Grupo de Estudos em Memória, Artes e Etnicidade (DEARTV/UFMA). Doutora em Ciências Sociais pela PUC-SP (2011), mestrado em Ciências Sociais pela Pontifícia Universidade Católica de São Paulo (2005). Graduação em Licenciatura em Educação Artística (FAAP). Estágio pós-doutoral no PPGECCO_UFMT, PNPD-CAPES. Tem experiência na área de Educação, com ênfase em Antropologia e Arte. Autora do livro ''Iconografias do Invisível: a arte de Feliciano e Luís Lana'', publicada pela editora Annablume em parceria com a FAPESP. Pesquisadora, desenvolveu trabalho com povos indígenas Guarani (Estado de São Paulo) Desana e Paumari, Rio Negro e Purus, no Amazonas e com diversas etnias de Mato Grosso. Atualmente dedica-se aos estudos das artes indígenas dos povos do Maranhão.`
      },
      {
        name: "Luisa Maria Pereira Osório da Fonseca",
        degree: "Doutora em Ciências da Cultura",
        lattes: "http://lattes.cnpq.br/7111745058057562",
        photoLink: "https://drive.google.com/file/d/14l-xn7O7OBx70aymQ7Z2dYbhuFc2Eo1K/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/14l-xn7O7OBx70aymQ7Z2dYbhuFc2Eo1K/view?usp=sharing"),
        bio: `Doutora em Ciências da Cultura pela Universidade de Trás-os-Montes e Alto D'Ouro/UTAD - Vila Real Portugal desde abril de 2021. Possui Mestrado em Comunicação e Cultura pela Universidade Federal do Rio de Janeiro/UFRJ (1998), é especialista em Metodologia do Ensino Superior pela Universidade Federal do Maranhão, Licenciada em Educação Artística pela Universidade Federal do Maranhão e Bacharel em Fisioterapia pelo UniCeuma. Ocupa o cargo de Professora Assistente I na Universidade Federal do Maranhão/UFMA, lotada no Departamento de Artes Visuais, onde exerce o cargo de Chefe de Departamento, onde atuou também como Coordenadora dos Cursos de Licenciatura em Educação Artística e Artes Visuais. Coordena a Galeria Acadêmica/GaAvi do mesmo departamento. É membro do Colegiado do Curso de Licenciatura em Artes Visuais e Membro do Núcleo Docente Estruturante dos cursos de Artes Visuais presenciais e o EaD. Participou da reformulação PPP do Curso de Licenciatura em Arte Visuais. Possui larga experiência profissional no ensino de Artes Visuais para o ensino médio e superior além de Cursos de Especialização e cursos curtos em História da Arte, Fundamentos da Linguagem Visual e Oficinas de Arte-Educação, Teoria e Crítica da Arte. Como fisioterapeuta, realizou atendimentos na modalidade Home Care em pacientes neurológicos e pesquisas em recrutamento da musculatura do assoalho pélvico em mulheres com prolapso.`
      },
      {
        name: "Maira Teresa Gonçalves Rocha",
        degree: "Doutora em Informática na Educação",
        lattes: "http://lattes.cnpq.br/1550970069538080",
        photoLink: "https://drive.google.com/file/d/1nQa0i0X-yDsQ9iBU2Oekeern9zV8i2zU/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1nQa0i0X-yDsQ9iBU2Oekeern9zV8i2zU/view?usp=sharing"),
        bio: `Professora Adjunto do Departamento de Artes Visuais da Universidade Federal do Maranhão (UFMA), vinculada a Pró-Reitoria de Extensão e Cultura - PROEC/UFMA/Divisão de Organização de Eventos. Doutora em Informática na Educação pela Universidade Federal do Rio Grande do Sul (UFRGS). Mestra em Educação (UFMA). Especialista em Metodologia do Ensino Superior (UFMA). Graduada em Licenciatura em Educação Artística com habilitação em Artes Plásticas (UFMA). Docente permanente do Programa de Pós-Graduação em Gestão de Ensino da Educação Básica - PPGEEB (Mestrado Profissional) - Área de estudo: ''Arte e formação de professores para o Ensino de Arte''. Supervisora de Estágio do Curso de Licenciatura em Artes Visuais. Coordenadora do Grupo de Pesquisa e Estudos sobre Arte, Educação e Estéticas Tecnológicas (GEPAEET). Autora do livro ''A Arte/Educação e as Dimensões Simbólicas do Imaginário para a Inclusão Social'' - EDUFMA.`
      },
      {
        name: "Mariana Estellita Lins Silva",
        degree: "Doutora em Artes Visuais",
        lattes: "http://lattes.cnpq.br/7810056251617885",
        photoLink: "https://drive.google.com/file/d/19anTQmyBkaN3e1bwQqcRmeb0GScC8_Zg/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/19anTQmyBkaN3e1bwQqcRmeb0GScC8_Zg/view?usp=sharing"),
        bio: `Professora Adjunta do Departamento de Artes Visuais da Universidade Federal do Maranhão - UFMA; Coordenadora do Grupo de Pesquisa Arte e História da Arte sob o Prisma da Cultura Visual - UFMA; Pesquisadora do Grupo de Pesquisa Musealização da Arte: poéticas em narrativas, da Universidade de Brasília - UNB; Doutora em Artes Visuais (linha de pesquisa - História e Crítica de Arte) pela Universidade Federal do Rio de Janeiro - PPGAV / EBA / UFRJ; Bolsista CAPES pelo Programa de Doutorado Sanduíche no Exterior na Universidade Nova de Lisboa - UNL; Mestre em Artes Visuais (linha de pesquisa - História e Crítica de Arte) pela Universidade Federal do Rio de Janeiro - PPGAV / EBA / UFRJ; Bacharel em Museologia pela Universidade Federal do Estado do Rio de Janeiro - UNIRIO.`
      },
      {
        name: "Mateus Alves Silva",
        degree: "Doutor em História",
        lattes: "http://lattes.cnpq.br/4764089212482223",
        photoLink: "https://drive.google.com/file/d/1gJmPLJ8SUqal9jh7CShQ5PlhW20YWhat/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1gJmPLJ8SUqal9jh7CShQ5PlhW20YWhat/view?usp=sharing"),
        bio: `Professor efetivo do Departamento de Artes Visuais da Universidade Federal do Maranhão. Possui doutorado em História (História da Arte) pela Universidade Estadual de Campinas (2020), com bolsa da Fundação de Amparo à Pesquisa do Estado de São Paulo e Estágio de Pesquisa na Universidade de Évora, Portugal. Possui mestrado em História (2012) e licenciatura plena em História (2008) pela Universidade Federal de Minas Gerais. Tem experiência nas áreas de História, Artes e Arquitetura, com ênfase em História da Arte e História da Arquitetura e Urbanismo, atuando principalmente nos seguintes temas: tratadística, literatura artística, tratados de arquitetura, tratados de pintura, perspectiva, quadratura, Andrea Pozzo.`
      },
      {
        name: "Pablo Sérvio",
        degree: "Doutor em arte e cultura visual (UFG)",
        lattes: "http://www.lattes.cnpq.br/1358162078604076",
        photoLink: "https://drive.google.com/file/d/1E58UYcCPNPitaA-rlvvXwTtLWWzAkxXk/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1E58UYcCPNPitaA-rlvvXwTtLWWzAkxXk/view?usp=sharing"),
        bio: `Professor da Licenciatura de Artes Visuais da Universidade Federal do Maranhão (UFMA). Realizou estágio pós-doutoral (PNPD/CAPES) e possui Doutorado e Mestrado pelo Programa de Pós-graduação em Arte e Cultura Visual da UFG, além de especialização em Teoria da Comunicação e da Imagem (UFC). Atualmente, é Coordenador de Área do PIBID e atua nos cursos de graduação lecionando Fotografia e Tecnologias da Informação e da Comunicação no Ensino da Arte. Nos últimos anos, tem redirecionado suas investigações para a fotografia expandida e a intersecção entre arte e tecnologia, experimentando com arte de código (Processing) e robótica (Arduino). Na extensão, coordena projetos voltados a Processos Fotográficos Alternativos, com ênfase na curadoria e organização de exposições de produção discente.`
      },
      {
        name: "Paulo César Alves de Carvalho",
        degree: "Mestre em Educação",
        lattes: "http://lattes.cnpq.br/2338827280692565",
        photoLink: "https://drive.google.com/file/d/1DKhJ50F815GFi9ZJWvSMCk3n_PjlYYeF/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1DKhJ50F815GFi9ZJWvSMCk3n_PjlYYeF/view?usp=sharing"),
        bio: `Mestrando em Educação pelo Programa de Pós-Graduação em Gestão de Ensino da Educação Básica pela Universidade Federal do Maranhão (PPGEEB/UFMA, 2023-); Possui graduação em Licenciatura em Educação Artística e Plástica pela Universidade Federal do Maranhão (1985). Atualmente é professor auxiliar do Departamento de Artes da Universidade Federal do Maranhão. Especialista em História do Maranhão (2004) onde apresentou trabalho monográfico: "Cultura Azulejar no Maranhão". Foi estagiário e bolsista do MinC-Brasil, com Programa de Bolsas Virtuose no Museu Nacional do Azulejo (Lisboa-Portugal, 1998/99) em Conservação de Azulejos de Fachada, restaurando sob orientação técnica do mesmo Museu diversas peças e painéis de seu acervo, dentre elas, uma Figura de Convite (raro tipo feminino) do século XVIII. De volta ao Brasil realizou cursos de Formação em capacitação de Conservação e Restauração de Azulejos, para os mesmos cursos elaborou material didático ilustrado com sua equipe de professores. Realizou cursos e oficinas de extensão em Ceramica-Azulejar. Esboçou Projeto para Criação do Museu do Azulejo no Maranhão para a Universidade Federal do Maranhão em 2003. (Texto informado pelo autor)`
      },
      {
        name: "Regiane Caire",
        degree: "Doutora em História da Ciência",
        lattes: "http://www.lattes.cnpq.br/5397420954481041",
        photoLink: "https://drive.google.com/file/d/16cEWzky6SwCr2D2cUEiq6mz6WWlgI_Y6/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/16cEWzky6SwCr2D2cUEiq6mz6WWlgI_Y6/view?usp=sharing"),
        bio: `Doutora vinculada à Universidade Federal do Maranhão UFMA com Pós-Doutorado em Conservação e Restauro de Documentação Gráfica realizado na Universidade Nova de Lisboa/Portugal. Líder do Grupo de Pesquisa A Imagem sobre o Papel GEPIPA/CNPQ, com atuação docente no curso de Licenciatura em Artes Visuais e professora permanente no Programa de Pós-Graduação em Artes Cênicas na linha de pesquisa Pedagogia das Artes Cênicas, Recepção e Mediação Cultural. Possui Doutorado em História da Ciência com ênfase nos processos da imagem impressa, Mestrado em Comunicação e Semiótica na linha de pesquisa Processo de Criação, ambos realizados na Pontifícia Universidade Católica de São Paulo PUCSP e licenciada em Artes Plásticas (licenciatura Plena) pela Fundação Armando Álvares Penteado FAAP no ano de 1984. Investiga a imagem impressa e originais sobre o papel e a visualidade na cenografia. Campo de estudo: a cor na cena, conservação e restauro do papel, gravura, ensino de artes, história do livro e da ciência.`
      },
      {
        name: "Vinícius Souza de Azevedo",
        degree: "Doutor em Artes Visuais",
        lattes: "http://lattes.cnpq.br/9977340212199342",
        photoLink: "https://drive.google.com/file/d/13_ZQIwNSOGPXicnWA5gGAY0DlZpyKNg7/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/13_ZQIwNSOGPXicnWA5gGAY0DlZpyKNg7/view?usp=sharing"),
        bio: `Artista visual, bordador, arte-educador e narrador de histórias, doutor pela ECA-USP, na linha de pesquisa Teoria do Ensino Aprendizagem da Arte. Coordenou oficinas de arte em diversas linguagens no Programa de Criança na Maré, gerido pela REDES da Maré, no Rio de Janeiro. Atuou como professor de Artes Visuais em turmas do 1 segmento do ensino fundamental no CEAT, Centro Educacional Anísio Teixeira (RJ) e na escola Projeto 21, em Curitiba. Atuou também como Professor Colaborador na Escola de Música e Belas Artes do Paraná, nos cursos de Licenciatura e Bacharelado em Artes Visuais e Bacharelado em Museologia. Desenvolveu material para disciplinas do curso de Licenciatura em Artes Visuais, modalidade EAD do Centro Universitário Unina. Prestou consultoria para formação continuada de docentes em arte para o Instituto Arte na Escola. Atualmente, é Professor Assistente do Departamento de Artes Visuais da Universidade Federal do Maranhão (UFMA), no curso de Licenciatura em Artes Visuais. É membro, desde 2010, do Grupo Multidisciplinar de Estudo e Pesquisa em Arte e Educação (GMEPAE), ligado à ECA-USP. Também integra o Grupo de Pesquisa Artes Visuais, Educação e Patrimônio (AVEP), ligado ao curso de Artes Visuais da UFMA. Tem experiência na área de Artes, com ênfase em Artes Visuais, Ensino de Arte e Narração de Histórias. Suas linhas de pesquisa incluem a metodologia de ensino da arte, a formação docente e as culturas populares.`
      }
    ],

    projects: [
      {
        title: "Visualidade e acervo digital no estudo da cena: espaço, cor, memória e arquivo",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Profa. Dra. Regiane Aparecida Caire da Silva",
        period: "2025",
        status: "em andamento",
        photoLink: "https://drive.google.com/file/d/10J7V0XTOMh2Nv9sq0EcokQLQrRtWiYhN/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/10J7V0XTOMh2Nv9sq0EcokQLQrRtWiYhN/view?usp=sharing")
      },
      {
        title: "O bordado no contexto do Bumba meu boi do Maranhão: arte e ensino a partir de referenciais das culturas populares.",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Prof. Dr. Vinícius Souza de Azevedo",
        period: "2025",
        status: "em andamento",
        photoLink: "https://drive.google.com/file/d/13KXyINd021NZRZLyK6oOoA1KwDvoq12z/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/13KXyINd021NZRZLyK6oOoA1KwDvoq12z/view?usp=sharing")
      },
      {
        title: "PIBID Edital 2024",
        type: "Programa de iniciação a docência",
        group: "ensino",
        responsible: "Prof. Dr. Pablo Petit Passos Sérvio",
        period: "2024",
        status: "em andamento",
        photoLink: "https://drive.google.com/file/d/1EyB8KM_YudtdHQj2bqHJXhBTAcC6h2L0/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1EyB8KM_YudtdHQj2bqHJXhBTAcC6h2L0/view?usp=sharing")
      },
      {
        title: "Monitoria nas Artes Visuais: atuação pedagógica dos discentes na disciplina Cultura Imaterial Regional",
        type: "Projeto de ensino e de monitoria",
        group: "ensino",
        responsible: "Profa. Dra. Elisene Castro Matos",
        period: "2020",
        status: "em andamento",
        photoLink: "https://drive.google.com/file/d/1MawCwtvw12f2u6QFr68Ds2AYdKHMDYmu/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1MawCwtvw12f2u6QFr68Ds2AYdKHMDYmu/view?usp=sharing")
      },
      {
        title: "A imagem impressa no entresséculos (XIX-XX): um estudo na Coleção Artur Azevedo",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Prof. Dr. Frederico Fernando Souza Silva",
        period: "2023",
        status: "em andamento",
        photoLink: "https://drive.google.com/file/d/1oJ-A-KwWzxk5H9T6Gxb-WMCfkiPg_g_f/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1oJ-A-KwWzxk5H9T6Gxb-WMCfkiPg_g_f/view?usp=sharing")
      },
      {
        title: "Fotografia Expandida, Arte Contemporânea e Ensino de Artes Visuais",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Prof. Dr. Pablo Petit Passos Sérvio",
        period: "2025",
        status: "em andamento",
        photoLink: "https://drive.google.com/file/d/1WHiXC6a-9LVwtaeHZG4o9qlnt0LrVsCN/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1WHiXC6a-9LVwtaeHZG4o9qlnt0LrVsCN/view?usp=sharing")
      },
      {
        title: "A imagem sobre o papel: ações artísticas como meio de promover a educação ambiental",
        type: "Projeto de extensão",
        group: "extensao",
        responsible: "Profa. Dra. Regiane Aparecida Caire da Silva",
        period: "2022",
        status: "em andamento",
        photoLink: "https://drive.google.com/file/d/1YM38mTWF-S0cgINXSnQgwG8nZBAHBnar/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1YM38mTWF-S0cgINXSnQgwG8nZBAHBnar/view?usp=sharing")
      },
      {
        title: "Patrimônio cultural como ferramenta para o ensino de Artes Visuais",
        type: "Projeto de Pesquisa",
        group: "pesquisa",
        responsible: "Prof. Dr. Mateus Alves Silva",
        period: "2025",
        status: "em andamento",
        photoLink: "",
        image: ""
      },
      {
        title: "Processos Fotográficos Alternativos",
        type: "Projeto de extensão",
        group: "extensao",
        responsible: "Prof. Dr. Pablo Petit Passos Sérvio",
        period: "2021-2025",
        status: "encerrado",
        photoLink: "https://drive.google.com/file/d/1E33LV-wAPbSqw7z_mtC9jJb7DMedM2Vy/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1E33LV-wAPbSqw7z_mtC9jJb7DMedM2Vy/view?usp=sharing")
      },
      {
        title: "A imagem gráfica na Coleção Artur Azevedo: estudo dos processos de impressão e da conservação preventiva do papel",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Profa. Dra. Regiane Aparecida Caire da Silva",
        period: "2020-2024",
        status: "encerrado",
        photoLink: "https://drive.google.com/file/d/1rKA5gjy4zwe7pplCNHymsvjnvCXffvft/view?usp=drive_link",
        image: driveImage("https://drive.google.com/file/d/1rKA5gjy4zwe7pplCNHymsvjnvCXffvft/view?usp=drive_link")
      },
      {
        title: "Os papeis da coleção Arthur Azevedo: estudo das tipologias gráficas e sua conservação",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Profa. Dra. Regiane Aparecida Caire da Silva",
        period: "2022-2024",
        status: "encerrado",
        photoLink: "https://drive.google.com/file/d/1Vda_vH6JZUJ4hmDm8R3Onxxmv8axC_WU/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1Vda_vH6JZUJ4hmDm8R3Onxxmv8axC_WU/view?usp=sharing")
      },
      {
        title: "A cor na cena nos trabalhos de Bob Wilson e do grupo La Fura dels Baus: iluminação, figurino, maquiagem e cenário",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Profa. Dra. Regiane Aparecida Caire da Silva",
        period: "2021-2024",
        status: "encerrado",
        photoLink: "https://drive.google.com/file/d/1ZwVFutPRe488DPboiJRLj8OZVQRuZ2SW/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1ZwVFutPRe488DPboiJRLj8OZVQRuZ2SW/view?usp=sharing")
      },
      {
        title: "Acervo aberto: um estudo das Coleções Banco Central e Bozanno (Foco Acadêmico - PROAES)",
        type: "Projeto de ensino e de monitoria",
        group: "ensino",
        responsible: "Prof. Dr. Frederico Fernando Souza Silva",
        period: "2021-2023",
        status: "encerrado",
        photoLink: "",
        image: ""
      },
      {
        title: "PIBID edital 2020",
        type: "Programa de iniciação à docência",
        group: "ensino",
        responsible: "Prof. Dr. Pablo Petit Passos Sérvio",
        period: "2020-2022",
        status: "encerrado",
        photoLink: "https://drive.google.com/file/d/1EyB8KM_YudtdHQj2bqHJXhBTAcC6h2L0/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1EyB8KM_YudtdHQj2bqHJXhBTAcC6h2L0/view?usp=sharing")
      },
      {
        title: "Arte e História da Arte sob o Prisma da Cultura Visual",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Profa. Dra. Mariana Estellita Lins Silva",
        period: "2020-2022",
        status: "encerrado",
        photoLink: "",
        image: ""
      },
      {
        title: "PIBID edital 2018",
        type: "Programa de iniciação à docência",
        group: "ensino",
        responsible: "Prof. Dr. Pablo Petit Passos Sérvio",
        period: "2018-2020",
        status: "encerrado",
        photoLink: "https://drive.google.com/file/d/1EyB8KM_YudtdHQj2bqHJXhBTAcC6h2L0/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/1EyB8KM_YudtdHQj2bqHJXhBTAcC6h2L0/view?usp=sharing")
      },
      {
        title: "A imagem sobre o papel: original e gravura",
        type: "Projeto de extensão",
        group: "extensao",
        responsible: "Profa. Dra. Regiane Aparecida Caire da Silva",
        period: "2015-2018",
        status: "encerrado",
        photoLink: "https://drive.google.com/file/d/1gQQx6biAugOn9bnjlw_kWDXpjKCH7SmG/view?usp=drive_link",
        image: driveImage("https://drive.google.com/file/d/1gQQx6biAugOn9bnjlw_kWDXpjKCH7SmG/view?usp=drive_link")
      },
      {
        title: "A contribuição de Assis Chateaubriand na formação do acervo artístico do Maranhão",
        type: "Projeto de pesquisa",
        group: "pesquisa",
        responsible: "Profa. Dra. Regiane Aparecida Caire da Silva",
        period: "2015-2017",
        status: "encerrado",
        photoLink: "https://drive.google.com/file/d/11DMZZs684bb-8YIaA0tBRm888yBSYCR6/view?usp=sharing",
        image: driveImage("https://drive.google.com/file/d/11DMZZs684bb-8YIaA0tBRm888yBSYCR6/view?usp=sharing")
      }
    ],

    documents: [
      "Projeto político pedagógico",
      "Normas de estágio",
      "Normas de Trabalho de Conclusão do Curso",
      "Quadro de atividades complementares",
      "Resolução Nº 1.175 - Normas reguladoras dos cursos de graduação UFMA",
      "Tabela de equivalência AV1 AV2",
      "Tabela de pré-requisitos",
      "Colação de Grau e Juramento",
      "Formulário para Aproveitamento de Estudos",
      "Requerimento Abono de Faltas",
      "Requerimento de inclusão e exclusão de disciplina",
      "Termo de Entrega de Monografia"
    ].map((title, index) => ({ title, index: index + 1 }))
  };

  window.SiteData = data;
})();
