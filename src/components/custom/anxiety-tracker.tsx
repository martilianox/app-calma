"use client"

import { useState, useEffect } from "react"
import { Calendar, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { supabase } from "@/lib/supabase"

interface AnxietyRecord {
  id: string
  level: number
  description: string
  date: string
  time: string
  created_at?: string
}

export function AnxietyTracker() {
  const [level, setLevel] = useState(5)
  const [description, setDescription] = useState("")
  const [records, setRecords] = useState<AnxietyRecord[]>([])
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    loadRecords()
  }, [])

  const loadRecords = async () => {
    // Tenta carregar do Supabase primeiro
    try {
      const { data, error } = await supabase
        .from('anxiety_records')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(30)

      if (!error && data) {
        setRecords(data.map(record => ({
          id: record.id,
          level: record.level,
          description: record.description,
          date: new Date(record.created_at).toLocaleDateString("pt-BR"),
          time: new Date(record.created_at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
          created_at: record.created_at
        })))
        return
      }
    } catch (error) {
      console.log("Supabase não configurado, usando localStorage")
    }

    // Fallback para localStorage
    const stored = localStorage.getItem("anxiety-records")
    if (stored) {
      setRecords(JSON.parse(stored))
    }
  }

  const saveRecord = async () => {
    setIsSaving(true)
    
    const newRecord: AnxietyRecord = {
      id: Date.now().toString(),
      level,
      description,
      date: new Date().toLocaleDateString("pt-BR"),
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    }

    // Tenta salvar no Supabase primeiro
    try {
      const { error } = await supabase
        .from('anxiety_records')
        .insert([{
          level,
          description,
          date: newRecord.date,
          time: newRecord.time
        }])

      if (!error) {
        toast.success("Registro salvo. Você está se cuidando, e isso já é muito.", {
          description: "Obrigada(o) por confiar esse momento aqui."
        })
        await loadRecords()
        setDescription("")
        setLevel(5)
        setIsSaving(false)
        return
      }
    } catch (error) {
      console.log("Supabase não configurado, usando localStorage")
    }

    // Fallback para localStorage
    const updatedRecords = [newRecord, ...records].slice(0, 30)
    setRecords(updatedRecords)
    localStorage.setItem("anxiety-records", JSON.stringify(updatedRecords))
    
    toast.success("Registro salvo. Você está se cuidando, e isso já é muito.", {
      description: "Obrigada(o) por confiar esse momento aqui."
    })
    
    setDescription("")
    setLevel(5)
    setIsSaving(false)
  }

  const getColorByLevel = (level: number) => {
    if (level <= 3) return "text-emerald-500"
    if (level <= 6) return "text-amber-500"
    return "text-rose-500"
  }

  const getBgColorByLevel = (level: number) => {
    if (level <= 3) return "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800"
    if (level <= 6) return "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
    return "bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800"
  }

  const getAverageLast7Days = () => {
    if (records.length === 0) return 0
    const last7 = records.slice(0, 7)
    const sum = last7.reduce((acc, r) => acc + r.level, 0)
    return (sum / last7.length).toFixed(1)
  }

  const getPersonalizedMessage = () => {
    const avg = Number(getAverageLast7Days())
    if (records.length === 0) return "Comece seu primeiro registro. Um passo de cada vez."
    if (avg <= 3) return "Você está indo muito bem. Continue cuidando de si."
    if (avg <= 6) return "Você está no caminho certo. Cada registro é um ato de cuidado."
    return "Percebo que tem sido difícil. Você não está sozinho(a)."
  }

  return (
    <div className="space-y-6">
      <Card className="border-2 border-purple-100 dark:border-purple-900 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
            <Calendar className="w-5 h-5" aria-hidden="true" />
            Como está sua ansiedade neste momento?
          </CardTitle>
          <CardDescription>
            Vamos aos poucos… no seu ritmo
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Nível de ansiedade
              </span>
              <span className={`text-4xl font-bold ${getColorByLevel(level)}`} aria-live="polite">
                {level}
              </span>
            </div>
            
            <input
              type="range"
              min="0"
              max="10"
              value={level}
              onChange={(e) => setLevel(Number(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, 
                  rgb(16 185 129) 0%, 
                  rgb(245 158 11) 50%, 
                  rgb(244 63 94) 100%)`
              }}
              aria-label={`Nível de ansiedade: ${level} de 10`}
            />
            
            <div className="flex justify-between text-xs text-gray-500">
              <span>0 - Calmo</span>
              <span>5 - Moderado</span>
              <span>10 - Muito ansioso</span>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="anxiety-description" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Se quiser, me conta o que estava acontecendo
            </label>
            <Textarea
              id="anxiety-description"
              placeholder="Escreva aqui se sentir vontade..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[100px] resize-none"
              aria-describedby="description-hint"
            />
            <p id="description-hint" className="text-xs text-gray-500">
              Seus dados ficam só entre nós
            </p>
          </div>

          <Button 
            onClick={saveRecord}
            disabled={isSaving}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all"
            size="lg"
            aria-label="Salvar registro de ansiedade"
          >
            {isSaving ? "Salvando..." : "Salvar registro"}
          </Button>
        </CardContent>
      </Card>

      {records.length > 0 && (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-purple-600" aria-hidden="true" />
              Seu caminho está ficando mais claro
            </CardTitle>
            <CardDescription>
              {getPersonalizedMessage()} • Média dos últimos 7 dias: <span className={`font-bold ${getColorByLevel(Number(getAverageLast7Days()))}`}>{getAverageLast7Days()}</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[400px] overflow-y-auto" role="list" aria-label="Histórico de registros">
              {records.map((record) => (
                <div 
                  key={record.id}
                  className={`p-4 rounded-lg border ${getBgColorByLevel(record.level)} transition-all hover:shadow-md`}
                  role="listitem"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`text-2xl font-bold ${getColorByLevel(record.level)}`} aria-label={`Nível ${record.level}`}>
                        {record.level}
                      </span>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        <div>{record.date}</div>
                        <div>{record.time}</div>
                      </div>
                    </div>
                  </div>
                  {record.description && (
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                      {record.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
