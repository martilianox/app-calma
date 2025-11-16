"use client"

import { useState } from "react"
import { BookOpen, Lightbulb, Heart, Brain, Users, Sparkles, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Content {
  id: string
  title: string
  category: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  summary: string
  content: string[]
  tips?: string[]
}

const contents: Content[] = [
  {
    id: "understanding-anxiety",
    title: "Entendendo a Ansiedade",
    category: "Fundamentos",
    icon: Brain,
    color: "from-blue-400 to-cyan-500",
    summary: "O que é ansiedade e como ela funciona no nosso corpo",
    content: [
      "A ansiedade é uma resposta natural do corpo a situações de perigo ou estresse. É um mecanismo de defesa que nos ajudou a sobreviver ao longo da evolução.",
      "Quando percebemos uma ameaça, nosso corpo ativa o sistema nervoso simpático, liberando hormônios como adrenalina e cortisol.",
      "Sintomas físicos comuns incluem: coração acelerado, respiração rápida, tensão muscular, sudorese e sensação de 'borboletas no estômago'.",
      "A ansiedade se torna um problema quando é desproporcional à situação, muito frequente ou interfere nas atividades diárias."
    ],
    tips: [
      "Reconhecer os sinais físicos da ansiedade é o primeiro passo para gerenciá-la",
      "Lembre-se: ansiedade é desconfortável, mas não é perigosa",
      "Seu corpo está tentando te proteger, mesmo que de forma exagerada"
    ]
  },
  {
    id: "breathing-techniques",
    title: "Técnicas de Respiração",
    category: "Práticas",
    icon: Sparkles,
    color: "from-purple-400 to-pink-500",
    summary: "Como usar a respiração para acalmar o sistema nervoso",
    content: [
      "A respiração é a ponte entre a mente e o corpo. É uma das poucas funções automáticas que podemos controlar conscientemente.",
      "Respirar profundamente ativa o sistema nervoso parassimpático, responsável pelo relaxamento e recuperação.",
      "A técnica 4-7-8: inspire por 4 segundos, segure por 7, expire por 8. Isso força o corpo a desacelerar.",
      "Respiração diafragmática: coloque uma mão no peito e outra na barriga. A barriga deve se mover mais que o peito."
    ],
    tips: [
      "Pratique respiração profunda 2-3 vezes ao dia, mesmo quando calmo",
      "Use a respiração como 'âncora' quando sentir ansiedade começando",
      "Expire sempre mais lentamente do que inspira para máximo relaxamento"
    ]
  },
  {
    id: "cognitive-distortions",
    title: "Armadilhas do Pensamento",
    category: "Fundamentos",
    icon: Lightbulb,
    color: "from-amber-400 to-orange-500",
    summary: "Identificando e desafiando pensamentos ansiosos",
    content: [
      "Distorções cognitivas são padrões de pensamento que distorcem a realidade e aumentam a ansiedade.",
      "Catastrofização: imaginar o pior cenário possível. 'E se eu passar mal na frente de todos?'",
      "Leitura mental: assumir que sabe o que os outros pensam. 'Todos acham que sou estranho.'",
      "Pensamento tudo-ou-nada: ver as coisas em extremos. 'Se não for perfeito, é um fracasso total.'",
      "Para desafiar: pergunte-se 'Quais são as evidências reais?' e 'Qual é uma visão mais equilibrada?'"
    ],
    tips: [
      "Anote seus pensamentos ansiosos para identificar padrões",
      "Trate pensamentos como hipóteses, não como fatos",
      "Pergunte: 'O que eu diria a um amigo nessa situação?'"
    ]
  },
  {
    id: "self-care",
    title: "Autocuidado Diário",
    category: "Estilo de Vida",
    icon: Heart,
    color: "from-rose-400 to-pink-500",
    summary: "Hábitos que fortalecem sua resiliência emocional",
    content: [
      "Sono adequado (7-9 horas) é fundamental. A privação de sono aumenta significativamente a ansiedade.",
      "Exercício físico regular libera endorfinas e reduz hormônios do estresse. Até 20 minutos de caminhada ajudam.",
      "Alimentação equilibrada: evite excesso de cafeína, açúcar e álcool, que podem piorar a ansiedade.",
      "Conexões sociais: passar tempo com pessoas queridas reduz o estresse e aumenta a sensação de segurança.",
      "Momentos de prazer: reserve tempo para atividades que você gosta, sem culpa."
    ],
    tips: [
      "Crie uma rotina de sono consistente, indo dormir e acordando no mesmo horário",
      "Comece pequeno: 10 minutos de exercício é melhor que nada",
      "Limite cafeína após 14h para não afetar o sono"
    ]
  },
  {
    id: "when-seek-help",
    title: "Quando Buscar Ajuda",
    category: "Orientações",
    icon: Users,
    color: "from-emerald-400 to-teal-500",
    summary: "Sinais de que é hora de procurar apoio profissional",
    content: [
      "Busque ajuda profissional se a ansiedade está interferindo significativamente na sua vida diária, trabalho ou relacionamentos.",
      "Sinais de alerta: evitar situações importantes, ataques de pânico frequentes, pensamentos intrusivos constantes.",
      "Terapia cognitivo-comportamental (TCC) é altamente eficaz para ansiedade, com resultados comprovados cientificamente.",
      "Medicação pode ser útil em alguns casos, sempre prescrita e acompanhada por psiquiatra.",
      "Não há vergonha em pedir ajuda. Cuidar da saúde mental é tão importante quanto cuidar da saúde física."
    ],
    tips: [
      "Psicólogos e psiquiatras são profissionais diferentes com papéis complementares",
      "Muitos planos de saúde cobrem atendimento psicológico",
      "Existem serviços gratuitos como CAPS e atendimento em universidades"
    ]
  },
  {
    id: "mindfulness-basics",
    title: "Atenção Plena no Dia a Dia",
    category: "Práticas",
    icon: BookOpen,
    color: "from-indigo-400 to-purple-500",
    summary: "Como praticar mindfulness em momentos cotidianos",
    content: [
      "Mindfulness é prestar atenção ao momento presente, sem julgamento. Não é esvaziar a mente, mas observar sem se prender.",
      "Você pode praticar em qualquer momento: ao comer, caminhar, tomar banho. Basta focar totalmente na experiência.",
      "Quando a mente divagar (e vai divagar!), gentilmente traga a atenção de volta. Isso é a prática, não um erro.",
      "Comece com 2-3 minutos por dia. Consistência é mais importante que duração.",
      "Mindfulness reduz ruminação (ficar repassando preocupações) e aumenta a capacidade de responder vs reagir."
    ],
    tips: [
      "Experimente: escolha uma refeição por dia para comer com atenção plena",
      "Use lembretes no celular para pausas de 1 minuto de respiração consciente",
      "Seja gentil consigo mesmo - a mente vai divagar, e tudo bem"
    ]
  }
]

const categories = ["Todos", "Fundamentos", "Práticas", "Estilo de Vida", "Orientações"]

export function EducationalContent() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [expandedContent, setExpandedContent] = useState<string | null>(null)

  const filteredContents = selectedCategory === "Todos" 
    ? contents 
    : contents.filter(c => c.category === selectedCategory)

  const toggleContent = (id: string) => {
    setExpandedContent(expandedContent === id ? null : id)
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          Aprender sobre ansiedade é um jeito de ganhar força
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Escolha um tema para explorar
        </p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : ""}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredContents.map((item) => {
          const Icon = item.icon
          const isExpanded = expandedContent === item.id
          
          return (
            <Card 
              key={item.id}
              className="hover:shadow-lg transition-all border-2 hover:border-purple-200 dark:hover:border-purple-800"
            >
              <CardHeader className="cursor-pointer" onClick={() => toggleContent(item.id)}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{item.title}</CardTitle>
                      <CardDescription>{item.summary}</CardDescription>
                      <span className="inline-block mt-2 text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" aria-label={isExpanded ? "Recolher conteúdo" : "Expandir conteúdo"}>
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </Button>
                </div>
              </CardHeader>
              
              {isExpanded && (
                <CardContent className="space-y-4 pt-0">
                  <div className="space-y-3">
                    {item.content.map((paragraph, index) => (
                      <p key={index} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  
                  {item.tips && item.tips.length > 0 && (
                    <div className={`bg-gradient-to-r ${item.color} bg-opacity-10 p-4 rounded-lg border-l-4`}
                         style={{ borderLeftColor: 'currentColor' }}>
                      <p className="font-semibold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
                        💡 Dicas Práticas
                      </p>
                      <ul className="space-y-2">
                        {item.tips.map((tip, index) => (
                          <li key={index} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                            <span className="text-purple-500 mt-1">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Button
                    onClick={() => toggleContent(item.id)}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    Recolher
                  </Button>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>

      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800">
        <CardContent className="pt-6">
          <p className="text-center text-gray-700 dark:text-gray-300">
            Siga no seu tempo. Pequenas constâncias mudam tudo.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
