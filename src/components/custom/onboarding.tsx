"use client"

import { useState } from "react"
import { Heart, ArrowRight, Sparkles, Target, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface OnboardingProps {
  onComplete: (data: OnboardingData) => void
}

export interface OnboardingData {
  name: string
  currentAnxiety: number
  hasTherapy: string
  mainGoal: string
  usageGoal: string
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<OnboardingData>({
    name: "",
    currentAnxiety: 5,
    hasTherapy: "",
    mainGoal: "",
    usageGoal: ""
  })

  const updateData = (field: keyof OnboardingData, value: string | number) => {
    setData({ ...data, [field]: value })
  }

  const nextStep = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      localStorage.setItem("onboarding-completed", "true")
      localStorage.setItem("user-name", data.name)
      onComplete(data)
    }
  }

  const skipOnboarding = () => {
    localStorage.setItem("onboarding-completed", "true")
    onComplete({
      name: "Visitante",
      currentAnxiety: 5,
      hasTherapy: "skip",
      mainGoal: "skip",
      usageGoal: "skip"
    })
  }

  const getColorByLevel = (level: number) => {
    if (level <= 3) return "text-emerald-500"
    if (level <= 6) return "text-amber-500"
    return "text-rose-500"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Step 0: Welcome */}
        {step === 0 && (
          <Card className="border-2 border-purple-200 dark:border-purple-800 shadow-2xl">
            <CardHeader className="text-center space-y-4 pb-8">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="w-10 h-10 text-white" />
                </div>
              </div>
              <div>
                <CardTitle className="text-3xl mb-3">Bem-vindo(a)</CardTitle>
                <CardDescription className="text-lg">
                  Este é seu espaço de calma. Um passo de cada vez.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
                <p className="text-center text-gray-700 dark:text-gray-300 leading-relaxed">
                  Aqui você aprende a entender sua ansiedade e a cuidar de você com mais leveza.
                </p>
              </div>
              
              <div className="space-y-3">
                <Button 
                  onClick={nextStep}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                  size="lg"
                >
                  Começar
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  onClick={skipOnboarding}
                  variant="ghost"
                  className="w-full"
                >
                  Pular
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 1: Name */}
        {step === 1 && (
          <Card className="border-2 border-purple-200 dark:border-purple-800 shadow-2xl">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Como podemos te chamar?</CardTitle>
              </div>
              <CardDescription>
                Vamos personalizar sua experiência
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Seu nome</Label>
                <Input
                  id="name"
                  placeholder="Digite seu nome..."
                  value={data.name}
                  onChange={(e) => updateData("name", e.target.value)}
                  className="text-lg"
                  autoFocus
                />
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={() => setStep(0)}
                  variant="outline"
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button 
                  onClick={nextStep}
                  disabled={!data.name.trim()}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                >
                  Avançar
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Current Anxiety Level */}
        {step === 2 && (
          <Card className="border-2 border-purple-200 dark:border-purple-800 shadow-2xl">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Como está sua ansiedade hoje?</CardTitle>
              </div>
              <CardDescription>
                Vamos aos poucos… no seu ritmo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Nível atual
                  </span>
                  <span className={`text-4xl font-bold ${getColorByLevel(data.currentAnxiety)}`}>
                    {data.currentAnxiety}
                  </span>
                </div>
                
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={data.currentAnxiety}
                  onChange={(e) => updateData("currentAnxiety", Number(e.target.value))}
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, 
                      rgb(16 185 129) 0%, 
                      rgb(245 158 11) 50%, 
                      rgb(244 63 94) 100%)`
                  }}
                />
                
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0 - Calmo</span>
                  <span>5 - Moderado</span>
                  <span>10 - Muito ansioso</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button 
                  onClick={nextStep}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                >
                  Avançar
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Therapy & Goal */}
        {step === 3 && (
          <Card className="border-2 border-purple-200 dark:border-purple-800 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl">Conte um pouco mais</CardTitle>
              <CardDescription>
                Isso nos ajuda a personalizar sua experiência
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Você faz terapia atualmente?</Label>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={data.hasTherapy === "yes" ? "default" : "outline"}
                    onClick={() => updateData("hasTherapy", "yes")}
                    className={data.hasTherapy === "yes" ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : ""}
                  >
                    Sim
                  </Button>
                  <Button
                    variant={data.hasTherapy === "no" ? "default" : "outline"}
                    onClick={() => updateData("hasTherapy", "no")}
                    className={data.hasTherapy === "no" ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : ""}
                  >
                    Não
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Qual seu principal objetivo no app?</Label>
                <div className="space-y-2">
                  {[
                    "Entender melhor minha ansiedade",
                    "Aprender técnicas de relaxamento",
                    "Acompanhar meu progresso",
                    "Ter apoio em momentos de crise"
                  ].map((goal) => (
                    <Button
                      key={goal}
                      variant={data.mainGoal === goal ? "default" : "outline"}
                      onClick={() => updateData("mainGoal", goal)}
                      className={`w-full justify-start ${data.mainGoal === goal ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : ""}`}
                    >
                      {goal}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button 
                  onClick={nextStep}
                  disabled={!data.hasTherapy || !data.mainGoal}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                >
                  Avançar
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Usage Goal */}
        {step === 4 && (
          <Card className="border-2 border-purple-200 dark:border-purple-800 shadow-2xl">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Última pergunta</CardTitle>
              </div>
              <CardDescription>
                Com que frequência você gostaria de usar o app?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                {[
                  "Todos os dias",
                  "Algumas vezes por semana",
                  "Quando sentir necessidade",
                  "Ainda não sei"
                ].map((goal) => (
                  <Button
                    key={goal}
                    variant={data.usageGoal === goal ? "default" : "outline"}
                    onClick={() => updateData("usageGoal", goal)}
                    className={`w-full justify-start ${data.usageGoal === goal ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : ""}`}
                  >
                    {goal}
                  </Button>
                ))}
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
                <p className="text-sm text-center text-gray-700 dark:text-gray-300">
                  Você não está sozinho(a). Vamos caminhar juntos.
                </p>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={() => setStep(3)}
                  variant="outline"
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button 
                  onClick={nextStep}
                  disabled={!data.usageGoal}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                >
                  Criar meu espaço
                  <Heart className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress indicator */}
        {step > 0 && (
          <div className="mt-6 flex justify-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all ${
                  s <= step 
                    ? "w-8 bg-gradient-to-r from-purple-500 to-pink-500" 
                    : "w-2 bg-gray-300 dark:bg-gray-700"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
