"use client"

import { useState, useEffect } from "react"
import { Play, RotateCcw, Wind, Heart, Brain, Sparkles, Moon, Smile } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"

interface Exercise {
  id: string
  title: string
  duration: number
  description: string
  icon: React.ComponentType<{ className?: string }>
  steps: string[]
  color: string
  benefits: string[]
}

const exercises: Exercise[] = [
  {
    id: "breathing-guided",
    title: "Respiração Guiada",
    duration: 2,
    description: "Encontre um cantinho confortável. Quando quiser, apertamos o play.",
    icon: Wind,
    color: "from-cyan-400 to-blue-500",
    benefits: ["Reduz ansiedade", "Acalma o corpo", "Traz presença"],
    steps: [
      "Inspira devagar…",
      "Solta o ar como quem solta um peso.",
      "Mais uma vez, no seu ritmo.",
      "Ótimo. Sua calma importa."
    ]
  },
  {
    id: "slow-thoughts",
    title: "Reduzir Pensamento Acelerado",
    duration: 3,
    description: "Vamos acalmar seus pensamentos juntos.",
    icon: Brain,
    color: "from-emerald-400 to-teal-500",
    benefits: ["Acalma a mente", "Reduz ruminação", "Traz clareza"],
    steps: [
      "Observe seu pensamento como se estivesse passando, não como verdade.",
      "Respira e deixa ele ir.",
      "Você não precisa segurar cada pensamento.",
      "Vá no seu ritmo. Eu tô com você nesse momento."
    ]
  },
  {
    id: "sleep-better",
    title: "Dormir Melhor",
    duration: 5,
    description: "Vamos preparar seu corpo para descansar.",
    icon: Moon,
    color: "from-indigo-400 to-purple-500",
    benefits: ["Melhora o sono", "Relaxa o corpo", "Acalma a mente"],
    steps: [
      "Relaxe lentamente os ombros…",
      "Deixe a respiração conduzir seu sono.",
      "Solte qualquer tensão que ainda estiver no corpo.",
      "Você merece descanso, independentemente de como foi o dia."
    ]
  },
  {
    id: "self-compassion",
    title: "Autocompaixão",
    duration: 3,
    description: "Fale consigo como falaria com alguém que ama.",
    icon: Heart,
    color: "from-rose-400 to-pink-500",
    benefits: ["Reduz autocrítica", "Aumenta amor próprio", "Traz gentileza"],
    steps: [
      "Você está fazendo o melhor que pode.",
      "Respira, está tudo bem sentir.",
      "Seu sentimento é válido.",
      "Vamos facilitar isso. Um passo de cada vez."
    ]
  },
  {
    id: "crisis-quick",
    title: "Exercício Rápido para Crise",
    duration: 2,
    description: "Vamos por partes… você tá fazendo o melhor que consegue.",
    icon: Sparkles,
    color: "from-orange-400 to-red-500",
    benefits: ["Acalma crises", "Traz presença", "Reduz pânico"],
    steps: [
      "Sinta seus pés no chão.",
      "Respira comigo.",
      "Você não está só.",
      "Vamos no seu ritmo."
    ]
  }
]

export function GuidedExercises() {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showCompletion, setShowCompletion] = useState(false)
  const [completedExercises, setCompletedExercises] = useState<string[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("completed-exercises")
    if (stored) {
      setCompletedExercises(JSON.parse(stored))
    }
  }, [])

  const startExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise)
    setCurrentStep(0)
    setIsPlaying(true)
    setShowCompletion(false)
    toast.info(`Começando: ${exercise.title}`, {
      description: "Vá no seu ritmo. Eu tô com você nesse momento."
    })
  }

  const resetExercise = () => {
    setSelectedExercise(null)
    setCurrentStep(0)
    setIsPlaying(false)
    setShowCompletion(false)
  }

  const nextStep = () => {
    if (selectedExercise && currentStep < selectedExercise.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      completeExercise()
    }
  }

  const completeExercise = () => {
    if (selectedExercise && !completedExercises.includes(selectedExercise.id)) {
      const updated = [...completedExercises, selectedExercise.id]
      setCompletedExercises(updated)
      localStorage.setItem("completed-exercises", JSON.stringify(updated))
    }
    setShowCompletion(true)
    toast.success("Ótimo. Sua calma importa.", {
      description: "Você está se cuidando, e isso já é muito."
    })
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setShowCompletion(false)
    }
  }

  const repeatExercise = () => {
    setCurrentStep(0)
    setShowCompletion(false)
  }

  if (selectedExercise) {
    return (
      <div className="space-y-6">
        <Card className="border-2 border-purple-100 dark:border-purple-900 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <selectedExercise.icon className="w-6 h-6" aria-hidden="true" />
                {selectedExercise.title}
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={resetExercise} aria-label="Voltar ao início">
                <RotateCcw className="w-4 h-4 mr-2" />
                Voltar ao início
              </Button>
            </div>
            <CardDescription>
              {selectedExercise.duration} minutos • {selectedExercise.benefits.join(" • ")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!showCompletion ? (
              <>
                <div className="relative" role="region" aria-live="polite" aria-label="Passo do exercício">
                  <div className="flex items-center justify-center mb-4">
                    <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${selectedExercise.color} flex items-center justify-center text-white text-4xl font-bold shadow-lg transition-transform hover:scale-105`}>
                      {currentStep + 1}
                    </div>
                  </div>
                  
                  <div className="text-center mb-6">
                    <p className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                      Passo {currentStep + 1} de {selectedExercise.steps.length}
                    </p>
                    <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                      {selectedExercise.steps[currentStep]}
                    </p>
                  </div>

                  <div className="flex gap-3 justify-center">
                    <Button
                      onClick={prevStep}
                      disabled={currentStep === 0}
                      variant="outline"
                      size="lg"
                      aria-label="Passo anterior"
                    >
                      Anterior
                    </Button>
                    <Button
                      onClick={nextStep}
                      className={`bg-gradient-to-r ${selectedExercise.color} text-white shadow-lg hover:shadow-xl transition-all`}
                      size="lg"
                      aria-label={currentStep === selectedExercise.steps.length - 1 ? "Concluir exercício" : "Próximo passo"}
                    >
                      {currentStep === selectedExercise.steps.length - 1 ? "Concluir" : "Próximo"}
                    </Button>
                  </div>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
                  <p className="text-sm text-purple-700 dark:text-purple-300 text-center">
                    No seu tempo tudo funciona melhor.
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center space-y-6 py-8" role="region" aria-live="polite" aria-label="Exercício concluído">
                <div className="flex items-center justify-center mb-4">
                  <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${selectedExercise.color} flex items-center justify-center text-white shadow-lg animate-pulse`}>
                    <Heart className="w-16 h-16" aria-hidden="true" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                    Ótimo. Sua calma importa.
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Como você se sente agora? Fique aqui o tempo que precisar.
                  </p>
                </div>

                <div className="flex gap-3 justify-center">
                  <Button
                    onClick={repeatExercise}
                    variant="outline"
                    size="lg"
                    aria-label="Repetir exercício"
                  >
                    Repetir exercício
                  </Button>
                  <Button
                    onClick={resetExercise}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-all"
                    size="lg"
                    aria-label="Voltar ao início"
                  >
                    Voltar ao início
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          Fazer exercício
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Encontre um cantinho confortável. Quando quiser, apertamos o play.
        </p>
        {completedExercises.length > 0 && (
          <p className="text-sm text-purple-600 dark:text-purple-400 mt-2">
            {completedExercises.length} dia{completedExercises.length > 1 ? 's' : ''} se cuidando. Isso é lindo de ver! 💜
          </p>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {exercises.map((exercise) => {
          const Icon = exercise.icon
          const isCompleted = completedExercises.includes(exercise.id)
          
          return (
            <Card 
              key={exercise.id}
              className="hover:shadow-lg transition-all cursor-pointer border-2 hover:border-purple-200 dark:hover:border-purple-800 relative"
              onClick={() => startExercise(exercise)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  startExercise(exercise)
                }
              }}
              aria-label={`Começar exercício: ${exercise.title}`}
            >
              {isCompleted && (
                <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  ✓ Feito
                </div>
              )}
              <CardHeader>
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${exercise.color} flex items-center justify-center mb-3 shadow-md`}>
                  <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <CardTitle className="text-lg">{exercise.title}</CardTitle>
                <CardDescription>{exercise.description}</CardDescription>
                <div className="flex flex-wrap gap-1 mt-2">
                  {exercise.benefits.map((benefit, index) => (
                    <span key={index} className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full">
                      {benefit}
                    </span>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    ⏱️ {exercise.duration} min
                  </span>
                  <Button 
                    size="sm"
                    className={`bg-gradient-to-r ${exercise.color} text-white shadow-md hover:shadow-lg transition-all`}
                    aria-label={`Começar respiração: ${exercise.title}`}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Começar respiração
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800 shadow-md">
        <CardContent className="pt-6">
          <p className="text-center text-gray-700 dark:text-gray-300">
            Siga no seu tempo. Pequenas constâncias mudam tudo.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
