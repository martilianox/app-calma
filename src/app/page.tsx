"use client"

import { useState, useEffect } from "react"
import { Heart, Activity, BookOpen, Menu, X, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnxietyTracker } from "@/components/custom/anxiety-tracker"
import { GuidedExercises } from "@/components/custom/guided-exercises"
import { EducationalContent } from "@/components/custom/educational-content"
import { Onboarding, OnboardingData } from "@/components/custom/onboarding"
import { CrisisMode } from "@/components/custom/crisis-mode"

type Tab = "tracker" | "exercises" | "content"

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [showCrisisMode, setShowCrisisMode] = useState(false)
  const [activeTab, setActiveTab] = useState<Tab>("tracker")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [greeting, setGreeting] = useState("")
  const [userName, setUserName] = useState("")

  useEffect(() => {
    const onboardingCompleted = localStorage.getItem("onboarding-completed")
    const storedName = localStorage.getItem("user-name")
    
    if (onboardingCompleted === "true") {
      setShowOnboarding(false)
      setUserName(storedName || "")
    }

    const hour = new Date().getHours()
    const name = storedName ? `, ${storedName}` : ""
    
    if (hour < 12) {
      setGreeting(`Bom dia${name}. Como seu corpo acordou hoje?`)
    } else if (hour < 18) {
      setGreeting(`Oi${name}. Como você tá se sentindo agora?`)
    } else {
      setGreeting(`Boa noite${name}. Vamos desacelerar juntos?`)
    }
  }, [])

  const handleOnboardingComplete = (data: OnboardingData) => {
    setShowOnboarding(false)
    setUserName(data.name)
    
    const hour = new Date().getHours()
    const name = data.name ? `, ${data.name}` : ""
    
    if (hour < 12) {
      setGreeting(`Bom dia${name}. Como seu corpo acordou hoje?`)
    } else if (hour < 18) {
      setGreeting(`Oi${name}. Como você tá se sentindo agora?`)
    } else {
      setGreeting(`Boa noite${name}. Vamos desacelerar juntos?`)
    }
  }

  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  const tabs = [
    { id: "tracker" as Tab, label: "Registrar meu dia", icon: Activity },
    { id: "exercises" as Tab, label: "Fazer exercício", icon: Heart },
    { id: "content" as Tab, label: "Ler conteúdo", icon: BookOpen }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
      {/* Crisis Mode Overlay */}
      {showCrisisMode && <CrisisMode onClose={() => setShowCrisisMode(false)} />}

      {/* Crisis Button - Fixed */}
      <button
        onClick={() => setShowCrisisMode(true)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-full shadow-2xl flex items-center justify-center text-white transition-transform hover:scale-110 animate-pulse"
        aria-label="Preciso de ajuda agora"
      >
        <AlertCircle className="w-8 h-8" />
      </button>

      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-purple-100 dark:border-purple-900 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                  Calma em Movimento
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Sua calma começa aqui
                </p>
              </div>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>

            {/* Desktop navigation */}
            <nav className="hidden md:flex gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    onClick={() => setActiveTab(tab.id)}
                    className={activeTab === tab.id ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : ""}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {tab.label}
                  </Button>
                )
              })}
            </nav>
          </div>

          {/* Mobile navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    onClick={() => {
                      setActiveTab(tab.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`w-full justify-start ${activeTab === tab.id ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : ""}`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {tab.label}
                  </Button>
                )
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl pb-24">
        {/* Welcome message */}
        {activeTab === "tracker" && (
          <div className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 border-purple-100 dark:border-purple-900">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
              {greeting}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Este é seu espaço de calma. Um passo de cada vez.
            </p>
          </div>
        )}

        {/* Tab content */}
        <div className="animate-in fade-in duration-300">
          {activeTab === "tracker" && <AnxietyTracker />}
          {activeTab === "exercises" && <GuidedExercises />}
          {activeTab === "content" && <EducationalContent />}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border-t border-purple-100 dark:border-purple-900">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Você não está sozinho(a). Vamos caminhar juntos.
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            🆘 CVV: 188 (24h) | CAPS: Busque a unidade mais próxima
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-600 mt-4">
            Este app não substitui atendimento profissional. Em caso de emergência, procure ajuda imediatamente.
          </p>
        </div>
      </footer>
    </div>
  )
}
