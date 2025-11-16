"use client"

import { useState, useEffect } from "react"
import { AlertCircle, Wind, Heart, Phone, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface CrisisModeProps {
  onClose: () => void
}

interface EmergencyContact {
  id: string
  name: string
  phone: string
  label: string
}

interface CrisisRecord {
  before: { symptoms: string[]; notes: string }
  during: { symptoms: string[]; notes: string }
  after: { symptoms: string[]; notes: string }
  timestamp: string
}

const beforeSymptoms = [
  "Coração acelerado",
  "Pensamentos rápidos",
  "Medo sem motivo",
  "Falta de ar",
  "Aperto no peito",
  "Tontura"
]

const duringSymptoms = [
  "Minha respiração ficou curta",
  "Estou tremendo",
  "Sinto que vai acontecer algo ruim",
  "Não estou no controle",
  "Sensação de desmaio"
]

const afterSymptoms = [
  "Cansado(a)",
  "Aliviado(a)",
  "Com medo de voltar",
  "Mais calmo(a)",
  "Triste"
]

export function CrisisMode({ onClose }: CrisisModeProps) {
  const [view, setView] = useState<"main" | "exercise" | "completion" | "record" | "contacts">("main")
  const [currentStep, setCurrentStep] = useState(0)
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [countdown, setCountdown] = useState(4)
  
  // Crisis recording states
  const [recordingPhase, setRecordingPhase] = useState<"before" | "during" | "after">("before")
  const [crisisRecord, setCrisisRecord] = useState<CrisisRecord>({
    before: { symptoms: [], notes: "" },
    during: { symptoms: [], notes: "" },
    after: { symptoms: [], notes: "" },
    timestamp: new Date().toISOString()
  })

  // Emergency contacts states
  const [contacts, setContacts] = useState<EmergencyContact[]>([])
  const [newContact, setNewContact] = useState({ name: "", phone: "", label: "amigo" })

  useEffect(() => {
    const stored = localStorage.getItem("emergency-contacts")
    if (stored) {
      setContacts(JSON.parse(stored))
    }
  }, [])

  const breathingSteps: Array<{ phase: "inhale" | "hold" | "exhale"; duration: number; text: string }> = [
    { phase: "inhale", duration: 4, text: "Inspira devagar…" },
    { phase: "hold", duration: 7, text: "Segura a respiração…" },
    { phase: "exhale", duration: 8, text: "Solta o ar como quem solta um peso…" }
  ]

  useEffect(() => {
    if (view !== "exercise") return

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          const nextStepIndex = (currentStep + 1) % breathingSteps.length
          
          if (currentStep === breathingSteps.length - 1 && prev <= 1) {
            setView("completion")
            return 0
          }

          setCurrentStep(nextStepIndex)
          setBreathPhase(breathingSteps[nextStepIndex].phase)
          return breathingSteps[nextStepIndex].duration
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [view, currentStep])

  const startExercise = () => {
    setView("exercise")
    setCurrentStep(0)
    setBreathPhase("inhale")
    setCountdown(4)
  }

  const repeatExercise = () => {
    startExercise()
  }

  const getCircleSize = () => {
    if (breathPhase === "inhale") return "scale-150"
    if (breathPhase === "hold") return "scale-150"
    return "scale-100"
  }

  const toggleSymptom = (phase: "before" | "during" | "after", symptom: string) => {
    setCrisisRecord(prev => ({
      ...prev,
      [phase]: {
        ...prev[phase],
        symptoms: prev[phase].symptoms.includes(symptom)
          ? prev[phase].symptoms.filter(s => s !== symptom)
          : [...prev[phase].symptoms, symptom]
      }
    }))
  }

  const updateNotes = (phase: "before" | "during" | "after", notes: string) => {
    setCrisisRecord(prev => ({
      ...prev,
      [phase]: { ...prev[phase], notes }
    }))
  }

  const saveCrisisRecord = () => {
    const records = JSON.parse(localStorage.getItem("crisis-records") || "[]")
    records.push(crisisRecord)
    localStorage.setItem("crisis-records", JSON.stringify(records))
    setView("main")
    setCrisisRecord({
      before: { symptoms: [], notes: "" },
      during: { symptoms: [], notes: "" },
      after: { symptoms: [], notes: "" },
      timestamp: new Date().toISOString()
    })
    setRecordingPhase("before")
  }

  const addContact = () => {
    if (!newContact.name || !newContact.phone) return
    
    const contact: EmergencyContact = {
      id: Date.now().toString(),
      ...newContact
    }
    
    const updatedContacts = [...contacts, contact]
    setContacts(updatedContacts)
    localStorage.setItem("emergency-contacts", JSON.stringify(updatedContacts))
    setNewContact({ name: "", phone: "", label: "amigo" })
  }

  const removeContact = (id: string) => {
    const updatedContacts = contacts.filter(c => c.id !== id)
    setContacts(updatedContacts)
    localStorage.setItem("emergency-contacts", JSON.stringify(updatedContacts))
  }

  // Completion view
  if (view === "completion") {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg border-2 border-purple-200 dark:border-purple-800 shadow-2xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-10 h-10 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl">Ótimo. Sua calma importa.</CardTitle>
            <CardDescription className="text-base">
              Como você se sente agora? Fique aqui o tempo que precisar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={repeatExercise}
                variant="outline"
                size="lg"
              >
                Repetir exercício
              </Button>
              <Button
                onClick={() => setView("record")}
                variant="outline"
                size="lg"
              >
                Registrar momento
              </Button>
            </div>

            <Button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              size="lg"
            >
              Voltar ao início
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Exercise view
  if (view === "exercise") {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 z-50 flex items-center justify-center p-4">
        <div className="text-center space-y-8">
          <div className="relative flex items-center justify-center">
            <div 
              className={`w-48 h-48 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-2xl transition-transform duration-1000 ease-in-out ${getCircleSize()}`}
            >
              <div className="text-white">
                <div className="text-6xl font-bold mb-2">{countdown}</div>
                <div className="text-sm uppercase tracking-wider">
                  {breathPhase === "inhale" && "Inspire"}
                  {breathPhase === "hold" && "Segure"}
                  {breathPhase === "exhale" && "Expire"}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-2xl text-white font-medium">
              {breathingSteps[currentStep].text}
            </p>
            <p className="text-purple-200">
              Vamos por partes… você tá fazendo o melhor que consegue.
            </p>
          </div>

          <Button
            onClick={() => setView("main")}
            variant="outline"
            className="bg-white/10 text-white border-white/20 hover:bg-white/20"
          >
            Pausar
          </Button>
        </div>
      </div>
    )
  }

  // Crisis recording view
  if (view === "record") {
    const currentSymptoms = recordingPhase === "before" ? beforeSymptoms : recordingPhase === "during" ? duringSymptoms : afterSymptoms
    const currentQuestion = recordingPhase === "before" 
      ? "O que você começou a sentir antes da crise?"
      : recordingPhase === "during"
      ? "O que está acontecendo agora com você?"
      : "Como você se sente agora?"
    const currentNotesPlaceholder = recordingPhase === "before"
      ? "Quer descrever um pouco mais?"
      : recordingPhase === "during"
      ? "O que você percebe nesse momento?"
      : "Quer deixar uma anotação para você mesmo(a)?"

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <Card className="w-full max-w-lg border-2 border-purple-200 dark:border-purple-800 shadow-2xl my-8">
          <CardHeader>
            <CardTitle className="text-xl">{currentQuestion}</CardTitle>
            <CardDescription>
              {recordingPhase === "before" && "Pré-crise"}
              {recordingPhase === "during" && "Durante a crise"}
              {recordingPhase === "after" && "Pós-crise"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Selecione o que você sentiu:</Label>
              <div className="flex flex-wrap gap-2">
                {currentSymptoms.map(symptom => (
                  <Button
                    key={symptom}
                    variant={crisisRecord[recordingPhase].symptoms.includes(symptom) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleSymptom(recordingPhase, symptom)}
                    className={crisisRecord[recordingPhase].symptoms.includes(symptom) ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : ""}
                  >
                    {symptom}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>{currentNotesPlaceholder}</Label>
              <Textarea
                placeholder="Escreva aqui se quiser..."
                value={crisisRecord[recordingPhase].notes}
                onChange={(e) => updateNotes(recordingPhase, e.target.value)}
                className="min-h-[100px]"
              />
            </div>

            <div className="flex gap-3">
              {recordingPhase !== "before" && (
                <Button
                  variant="outline"
                  onClick={() => setRecordingPhase(recordingPhase === "after" ? "during" : "before")}
                  className="flex-1"
                >
                  Voltar
                </Button>
              )}
              {recordingPhase === "before" && (
                <Button
                  variant="outline"
                  onClick={() => setView("completion")}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              )}
              <Button
                onClick={() => {
                  if (recordingPhase === "before") setRecordingPhase("during")
                  else if (recordingPhase === "during") setRecordingPhase("after")
                  else saveCrisisRecord()
                }}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white"
              >
                {recordingPhase === "after" ? "Salvar" : "Avançar"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Emergency contacts view
  if (view === "contacts") {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <Card className="w-full max-w-lg border-2 border-purple-200 dark:border-purple-800 shadow-2xl my-8">
          <CardHeader>
            <CardTitle>Quem você quer ter por perto nesses momentos?</CardTitle>
            <CardDescription>
              Esses contatos só aparecem para você. Aqui é um espaço seguro.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Nome</Label>
                <Input
                  id="contact-name"
                  placeholder="Nome do contato"
                  value={newContact.name}
                  onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-phone">Telefone</Label>
                <Input
                  id="contact-phone"
                  placeholder="(00) 00000-0000"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-label">Tipo</Label>
                <select
                  id="contact-label"
                  value={newContact.label}
                  onChange={(e) => setNewContact({ ...newContact, label: e.target.value })}
                  className="w-full p-2 border rounded-md bg-background"
                >
                  <option value="amigo">Amigo</option>
                  <option value="familiar">Familiar</option>
                  <option value="terapeuta">Terapeuta</option>
                  <option value="emergência">Emergência</option>
                </select>
              </div>
              <Button
                onClick={addContact}
                disabled={!newContact.name || !newContact.phone || contacts.length >= 5}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar contato
              </Button>
              {contacts.length >= 5 && (
                <p className="text-sm text-amber-600 dark:text-amber-400 text-center">
                  Limite de 5 contatos atingido
                </p>
              )}
            </div>

            {contacts.length > 0 && (
              <div className="space-y-2">
                <Label>Seus contatos:</Label>
                {contacts.map(contact => (
                  <div key={contact.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{contact.name}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{contact.phone}</div>
                      <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full">
                        {contact.label}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.location.href = `tel:${contact.phone}`}
                      >
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeContact(contact.id)}
                      >
                        <Trash2 className="w-4 h-4 text-rose-500" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Button
              onClick={() => setView("main")}
              variant="outline"
              className="w-full"
            >
              Voltar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Main crisis mode view
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg border-2 border-rose-200 dark:border-rose-800 shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
              <AlertCircle className="w-10 h-10 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">Respira comigo. Você não está só.</CardTitle>
          <CardDescription className="text-base">
            Vamos fazer um exercício de respiração de 2 minutos juntos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-rose-50 dark:bg-rose-900/20 p-6 rounded-lg border border-rose-200 dark:border-rose-800 space-y-3">
            <div className="flex items-start gap-3">
              <Wind className="w-6 h-6 text-rose-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-200 mb-2">
                  Respiração 4-7-8
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Esta técnica ajuda a acalmar o sistema nervoso rapidamente. Vamos fazer juntos, no seu ritmo.
                </p>
              </div>
            </div>
          </div>

          <Button
            onClick={startExercise}
            className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white"
            size="lg"
          >
            <Wind className="w-5 h-5 mr-2" />
            Começar respiração
          </Button>

          {contacts.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Seus contatos de emergência:
              </p>
              {contacts.slice(0, 3).map(contact => (
                <Button
                  key={contact.id}
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => window.location.href = `tel:${contact.phone}`}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Ligar para {contact.name}
                </Button>
              ))}
            </div>
          )}

          <Button
            onClick={() => setView("contacts")}
            variant="outline"
            className="w-full"
          >
            {contacts.length > 0 ? "Gerenciar contatos" : "Adicionar contatos de emergência"}
          </Button>

          <div className="space-y-3">
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Precisa de ajuda profissional agora?
              </p>
              <div className="space-y-2 text-sm">
                <a 
                  href="tel:188" 
                  className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <div>
                    <div className="font-medium text-emerald-700 dark:text-emerald-300">CVV - 188</div>
                    <div className="text-xs text-emerald-600 dark:text-emerald-400">Apoio emocional 24h (ligação gratuita)</div>
                  </div>
                </a>
                <a 
                  href="tel:192" 
                  className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-rose-900/20 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/30 transition-colors"
                >
                  <Phone className="w-4 h-4 text-rose-600" />
                  <div>
                    <div className="font-medium text-rose-700 dark:text-rose-300">SAMU - 192</div>
                    <div className="text-xs text-rose-600 dark:text-rose-400">Emergências médicas</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <Button
            onClick={onClose}
            variant="ghost"
            className="w-full"
          >
            Voltar
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
