"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend } from "recharts"
import { Target, TrendingUp, Calendar, AlertTriangle, BrainCircuit } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"

// Mock Data
const topicAccuracyData: any[] = [] // Empty initially since no real quizzes taken

const recentSessions: any[] = []

export default function ProgressPage() {
  const [mounted, setMounted] = useState(false)
  const [predictedScore, setPredictedScore] = useState<number | null>(null)
  const [predictedAIR, setPredictedAIR] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
    const fetchPrediction = async () => {
      try {
        const response = await fetch("http://localhost:8000/predict-air", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mock_test_1: 45.5,
            mock_test_2: 52.0,
            mock_test_3: 56.5,
            study_hours: 22.0,
            avg_time_per_question: 2.1
          })
        })
        const result = await response.json()
        if (result.predicted_score) {
          setPredictedScore(result.predicted_score)
          setPredictedAIR(result.predicted_air)
        }
      } catch (e) {
        console.error("Failed to fetch ML recommendation", e)
      }
    }
    fetchPrediction()
  }, [])

  const overallAccuracy = 0
  const streak = 0
  const radialData = [{ name: "Accuracy", value: overallAccuracy, fill: "var(--primary)" }]

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Progress & Analytics</h1>
        <p className="text-muted-foreground mt-1">Track your performance and identify weak areas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Overall Accuracy */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Card className="h-full bg-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" /> Overall Accuracy
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-4">
              {mounted && (
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" barSize={20} data={radialData} startAngle={180} endAngle={0}>
                      <RadialBar background dataKey="value" cornerRadius={10} />
                      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-4xl font-bold fill-foreground" dy="-10">
                        {overallAccuracy}%
                      </text>
                      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-sm fill-muted-foreground" dy="15">
                        Lifetime
                      </text>
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* ML Prediction Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
          <Card className="h-full bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-purple-500" /> AI Score Predictor
              </CardTitle>
              <CardDescription>Based on your current trajectory</CardDescription>
            </CardHeader>
            <CardContent>
              {predictedScore ? (
                <div className="flex flex-col items-center justify-center py-2 text-center">
                  <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-500">
                    AIR {predictedAIR}
                  </div>
                  <p className="text-sm font-bold mt-2">Predicted Score: {predictedScore} / 100</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-6 text-center text-muted-foreground">
                  <p className="animate-pulse">Loading AI Prediction...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Study Streak */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }}>
          <Card className="h-full bg-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-muted-foreground" /> Study Streak
              </CardTitle>
              <CardDescription>Consistent days studied</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-6">
              <div className="text-6xl font-bold text-muted-foreground flex items-baseline gap-2">
                {streak} <span className="text-xl font-normal">Days</span>
              </div>
              <p className="text-sm text-muted-foreground mt-6 text-center">
                Start your first study session to build your streak!
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Topic-wise Accuracy Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="col-span-1 lg:col-span-2">
          <Card className="h-full bg-card">
            <CardHeader>
              <CardTitle className="text-lg">Topic-wise Accuracy</CardTitle>
              <CardDescription>Your performance breakdown across all attempted topics</CardDescription>
            </CardHeader>
            <CardContent>
              {topicAccuracyData.length > 0 ? (
                mounted && (
                  <div className="h-72 w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={topicAccuracyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted-foreground)' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted-foreground)' }} dx={-10} domain={[0, 100]} />
                        <Tooltip 
                          cursor={{ fill: 'var(--muted)' }}
                          contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--foreground)' }}
                          itemStyle={{ color: 'var(--foreground)' }}
                        />
                        <Bar dataKey="accuracy" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )
              ) : (
                <div className="h-72 w-full mt-4 flex items-center justify-center border-2 border-dashed border-border rounded-lg text-muted-foreground">
                  No topics attempted yet.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Sessions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="col-span-1">
          <Card className="h-full bg-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" /> Recent Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentSessions.length > 0 ? (
                <div className="space-y-4">
                  {recentSessions.map((session) => (
                    <div key={session.id} className="flex flex-col gap-1 p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-sm">{session.topic}</span>
                        <span className={`text-sm font-bold ${(session.score / session.total) > 0.5 ? 'text-success' : 'text-error'}`}>
                          {session.score}/{session.total}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">{session.date}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center h-32 text-muted-foreground text-center">
                  You haven't completed any sessions yet.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
