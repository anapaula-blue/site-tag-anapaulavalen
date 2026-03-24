export default function SiteTAG() {
  const sections = [
    {
      title: "Base em neurociência",
      text: "Conteúdo clínico com linguagem acessível, explicando ansiedade e TAG a partir do funcionamento do cérebro, da regulação emocional e da resposta ao estresse.",
    },
    {
      title: "Mindfulness com propósito",
      text: "Práticas de presença, respiração e consciência aplicadas de forma sensível, realista e integrada ao cuidado psicológico.",
    },
    {
      title: "Acolhimento com autoridade",
      text: "Um espaço para quem deseja entender a mente, reduzir o sofrimento e reencontrar clareza, calma e direção.",
    },
  ];

  const symptoms = [
    "Preocupação excessiva e difícil de controlar",
    "Pensamentos acelerados e repetitivos",
    "Tensão constante no corpo",
    "Dificuldade para relaxar",
    "Cansaço mental frequente",
    "Irritabilidade e alterações no sono",
  ];

  const differ = [
    {
      title: "Ansiedade",
      text: "Resposta natural do corpo diante de desafios, incertezas ou situações de alerta.",
    },
    {
      title: "TAG",
      text: "Quando a preocupação se torna persistente, intensa e desgastante, mesmo sem um motivo claro.",
    },
  ];

  const care = [
    "Respiração lenta e consciente",
    "Treino de atenção ao presente",
    "Psicoeducação sobre ansiedade e cérebro",
    "Mindfulness aplicado à rotina real",
    "Estratégias de regulação emocional",
    "Cuidado psicológico com profundidade e clareza",
  ];

  const audience = [
    "Para quem vive em preocupação constante e sente a mente sempre acelerada.",
    "Para quem percebe sintomas físicos da ansiedade, como tensão, aperto no peito e inquietação.",
    "Para quem deseja compreender o cérebro ansioso com base em neurociência e estratégias práticas.",
    "Para quem busca um cuidado psicológico sério, acolhedor e alinhado ao mindfulness.",
  ];

  const faqs = [
    {
      q: "Ansiedade e TAG são a mesma coisa?",
      a: "Não. A ansiedade pode ser uma resposta natural do corpo diante de desafios. No TAG, a preocupação se torna persistente, excessiva e desgastante, afetando a qualidade de vida.",
    },
    {
      q: "O mindfulness substitui terapia?",
      a: "Não. O mindfulness é um recurso valioso, mas aqui ele aparece como parte de um cuidado psicológico mais amplo, integrado à escuta clínica e à compreensão do funcionamento da mente.",
    },
    {
      q: "O atendimento ajuda em sintomas físicos da ansiedade?",
      a: "Sim. Quando a ansiedade se manifesta no corpo, o trabalho terapêutico ajuda a reconhecer gatilhos, regular o sistema de alerta e desenvolver respostas mais seguras.",
    },
    {
      q: "Quando procurar ajuda?",
      a: "Quando a ansiedade começa a interferir no sono, nas relações, no trabalho, nas decisões e no bem-estar. Sofrimento recorrente merece cuidado.",
    },
  ];

  const testimonials = [
    {
      name: "Paciente",
      text: "Encontrei um espaço de acolhimento real, com profundidade e clareza. Pela primeira vez, consegui entender o que estava acontecendo comigo sem me sentir julgada.",
    },
    {
      name: "Paciente",
      text: "A forma como Ana Paula traduz a ansiedade com base em neurociência trouxe segurança. O cuidado é sensível, mas também muito técnico e consistente.",
    },
    {
      name: "Paciente",
      text: "Aprendi a olhar para minha mente com mais gentileza. O processo me ajudou a desacelerar e a voltar para mim com mais presença.",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-100 via-white to-blue-50" />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-amber-100/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:px-10 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="mb-4 inline-flex items-center rounded-full border border-stone-200 bg-white/80 px-4 py-2 text-sm font-medium text-blue-900 shadow-sm backdrop-blur">
              Psicologia, neurociência e mindfulness
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-stone-900 md:text-6xl">
              Ana Paula Valen: referência em <span className="text-blue-900">TAG</span> com base em neurociência e mindfulness.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600 md:text-xl">
              Psicóloga com atuação voltada ao Transtorno de Ansiedade Generalizada, unindo neurociência, mindfulness e escuta clínica para oferecer acolhimento, clareza e direção prática.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#sobre"
                className="rounded-2xl bg-blue-900 px-6 py-3 text-center text-base font-medium text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-blue-950"
              >
                Conheça o trabalho
              </a>
              <a
                href="#tag"
                className="rounded-2xl border border-stone-300 bg-white px-6 py-3 text-center text-base font-medium text-stone-700 transition hover:-translate-y-0.5 hover:border-stone-400"
              >
                Entenda o TAG
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {sections.map((item) => (
                <div key={item.title} className="rounded-2xl border border-stone-200 bg-white/80 p-4 shadow-sm backdrop-blur">
                  <h3 className="text-base font-semibold text-stone-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-100 to-amber-50 blur-2xl" />
            <div className="relative rounded-[2rem] border border-stone-200 bg-white p-4 shadow-2xl">
              <img
                src="/hero.png"
                alt="Ana Paula Valen com gato e arara azul"
                className="h-[560px] w-full rounded-[1.5rem] object-cover object-[60%_20%]"
              />
              <div className="absolute inset-x-10 bottom-10 rounded-[1.5rem] bg-white/90 p-5 shadow-xl backdrop-blur">
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-blue-900">Saúde mental com profundidade</p>
                <p className="mt-2 text-2xl font-semibold text-stone-900">Cuidado psicológico com profundidade, presença e autoridade em ansiedade e TAG.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-900">Sobre</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">
              Ana Paula Valen | Psicologia baseada em ciência, presença e escuta qualificada.
            </h2>
            <p className="mt-6 text-lg leading-8 text-stone-600">
              O cuidado com a ansiedade precisa ir além de frases prontas. Aqui, Ana Paula Valen integra neurociência, regulação emocional e mindfulness para ajudar cada pessoa a entender o que está acontecendo na mente, no corpo e na rotina.
            </p>
            <p className="mt-4 text-lg leading-8 text-stone-600">
              A proposta é oferecer informação séria, linguagem clara e uma experiência de acolhimento que respeita tanto a dor quanto a possibilidade de transformação.
            </p>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[2rem] bg-blue-900 p-8 text-white shadow-lg">
              <h3 className="text-2xl font-semibold">Autoridade em TAG</h3>
              <p className="mt-3 leading-7 text-blue-50">
                Conteúdo especializado para quem busca compreender o Transtorno de Ansiedade Generalizada com profundidade, sem perder a sensibilidade.
              </p>
            </div>
            <div className="rounded-[2rem] border border-stone-200 bg-stone-100 p-8">
              <h3 className="text-2xl font-semibold text-stone-900">Mindfulness aplicado</h3>
              <p className="mt-3 leading-7 text-stone-600">
                Não como conceito distante, mas como prática possível para desacelerar, observar pensamentos e cultivar presença com mais gentileza.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="tag" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-900">Entenda o transtorno</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">O que é TAG?</h2>
            <p className="mt-6 text-lg leading-8 text-stone-600">
              O Transtorno de Ansiedade Generalizada é uma condição marcada por preocupação excessiva, persistente e difícil de controlar. Diferente da ansiedade comum, que aparece em situações específicas, no TAG a mente permanece em alerta por tempo prolongado, mesmo quando não existe uma ameaça concreta.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-stone-200 bg-stone-50 p-8">
              <h3 className="text-2xl font-semibold text-stone-900">Sinais frequentes</h3>
              <div className="mt-6 grid gap-3">
                {symptoms.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-900" />
                    <p className="text-stone-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-stone-900">Ansiedade x TAG</h3>
              <div className="mt-6 grid gap-4">
                {differ.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-stone-200 p-5">
                    <p className="text-lg font-semibold text-blue-900">{item.title}</p>
                    <p className="mt-2 leading-7 text-stone-600">{item.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-amber-50 p-5 text-stone-700">
                A ansiedade protege. No TAG, ela ultrapassa o ponto de equilíbrio e começa a gerar sofrimento, exaustão e perda de qualidade de vida.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-900">Para quem é o atendimento</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">Um cuidado pensado para quem precisa de direção e estabilidade interna.</h2>
            <div className="mt-6 grid gap-4">
              {audience.map((item) => (
                <div key={item} className="rounded-2xl bg-stone-50 p-5 text-stone-700 shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-blue-900 p-8 text-white shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Diferenciais</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Ciência, presença e aplicação prática.</h2>
            <p className="mt-5 text-lg leading-8 text-blue-50">
              O processo terapêutico é construído para ajudar a pessoa a compreender seus padrões emocionais, regular a ansiedade e desenvolver recursos internos com mais clareza, constância e segurança.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] bg-stone-900 p-8 text-white shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Neurociência e mindfulness</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Como o cuidado acontece</h2>
            <p className="mt-5 text-lg leading-8 text-stone-300">
              O cérebro ansioso aprende a antecipar ameaças. O trabalho terapêutico ajuda a reconhecer esse padrão, regular o sistema de alerta e desenvolver novas respostas com mais presença, clareza e segurança interna.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {care.map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1">
                <div className="mb-4 h-10 w-10 rounded-2xl bg-blue-100" />
                <p className="text-base leading-7 text-stone-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div key={index} className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
              <div className="mb-4 text-3xl text-blue-900">“</div>
              <p className="text-lg leading-8 text-stone-600">{item.text}</p>
              <p className="mt-6 font-semibold text-stone-900">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-900">Perguntas frequentes</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">Dúvidas comuns sobre ansiedade, TAG e cuidado psicológico.</h2>
          <div className="mt-8 grid gap-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-2xl bg-stone-50 p-6">
                <h3 className="text-lg font-semibold text-stone-900">{item.q}</h3>
                <p className="mt-2 leading-7 text-stone-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-blue-900 to-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Clareza e direção</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                A mente pode aprender a desacelerar.
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-50">
                Entender o TAG é o primeiro passo. O próximo é construir um caminho de cuidado baseado em ciência, presença e constância.
              </p>
            </div>

            <a
              href="https://wa.me/5511989451736"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-white px-6 py-3 text-base font-semibold text-blue-900 shadow-lg transition hover:-translate-y-0.5"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="contato" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-900">Contato</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Um espaço para quem precisa de orientação, acolhimento e clareza.</h2>
            <p className="mt-5 text-lg leading-8 text-stone-600">
              WhatsApp: (11) 98945-1736. Este site foi estruturado para transmitir autoridade, confiança e sensibilidade desde a primeira dobra, facilitando o contato de quem busca cuidado psicológico com profundidade.
            </p>
          </div>

          <div className="rounded-[2rem] border border-dashed border-stone-300 bg-stone-50 p-8">
            <h3 className="text-2xl font-semibold text-stone-900">Sugestões para personalizar</h3>
            <ul className="mt-5 space-y-3 text-stone-600">
              <li>• Inserir número do CRP</li>
              <li>• Conectar botão direto ao WhatsApp: (11) 98945-1736</li>
              <li>• Incluir depoimentos ou perguntas frequentes</li>
              <li>• Substituir imagem principal por foto autoral</li>
            </ul>
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/5511989451736"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-blue-900 px-5 py-4 text-sm font-semibold text-white shadow-2xl shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-950"
      >
        WhatsApp
      </a>
    </div>
  );
}
