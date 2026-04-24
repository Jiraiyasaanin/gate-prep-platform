"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpDown, BookOpen, Clock, Target, ArrowRight } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import topicDataRaw from "@/data/topic_probabilities.json"

// Filter out artifacts like "\""
const topicData = topicDataRaw.filter(t => t.topic.length > 3)

export default function DashboardPage() {
  const [data, setData] = useState(topicData)
  const [sortOrder, setSortOrder] = useState<"prob-desc" | "prob-asc" | "alpha">("prob-desc")
  const [recommendedTopic, setRecommendedTopic] = useState<string | null>(null)

  useEffect(() => {
    // Fetch Next-Best-Topic from ML Backend using synthetic recent mock scores
    const fetchRecommendation = async () => {
      try {
        const response = await fetch("http://localhost:8000/recommend-topic", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            Computer_Networks: 8.5,
            Operating_Systems: 6.0,
            Mathematics: 5.5, // Low Score
            General_Aptitude: 9.0,
            Programming_Data_Structures: 7.2,
            Computer_Organization: 4.1, // Low Score
            Digital_Logic: 8.0,
            Theory_of_Computation: 5.0 // Low Score
          })
        })
        const result = await response.json()
        if (result.recommended_topic) {
          setRecommendedTopic(result.recommended_topic)
        }
      } catch (e) {
        console.error("Failed to fetch ML recommendation", e)
      }
    }
    fetchRecommendation()
  }, [])

  const handleSort = () => {
    const nextOrder = sortOrder === "prob-desc" ? "prob-asc" : sortOrder === "prob-asc" ? "alpha" : "prob-desc"
    setSortOrder(nextOrder)
    
    setData([...topicData].sort((a, b) => {
      if (nextOrder === "prob-desc") return parseFloat(b.probability) - parseFloat(a.probability)
      if (nextOrder === "prob-asc") return parseFloat(a.probability) - parseFloat(b.probability)
      return a.topic.localeCompare(b.topic)
    }))
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Topic Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            GATE CSE topics ranked by predicted probability. Dive into high-weightage subjects first.
          </p>
        </div>
        <Button onClick={handleSort} variant="outline" className="flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4" />
          Sort: {sortOrder === "prob-desc" ? "Highest Probability" : sortOrder === "prob-asc" ? "Lowest Probability" : "Alphabetical"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((topic, index) => {
          const isRecommended = topic.topic === recommendedTopic;
          return (
          <motion.div
            key={topic.topic}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className={`relative h-full flex flex-col transition-colors bg-card ${isRecommended ? 'border-2 border-primary/80 shadow-[0_0_15px_rgba(var(--primary),0.3)]' : 'hover:border-primary/50'}`}>
              <CardHeader className="pb-2">
                {isRecommended && (
                  <div className="absolute top-0 right-4 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold shadow-md">
                    ✨ AI Recommended Topic
                  </div>
                )}
                <div className="flex justify-between items-start mt-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded">
                    <Target className="h-4 w-4" />
                    {topic.probability}% Predicted Score
                  </div>
                  <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded ${
                    topic.weight.includes('High') ? 'bg-error/10 text-error border border-error/20' :
                    topic.weight.includes('Medium') ? 'bg-warning/10 text-warning border border-warning/20' :
                    'bg-success/10 text-success border border-success/20'
                  }`}>
                    {topic.weight}
                  </span>
                </div>
                <CardTitle className="text-xl mt-4 line-clamp-2 min-h-[3.5rem]">
                  {topic.topic}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4 flex-1">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Historical Frequency</span>
                      <span className="font-medium">{topic.count} questions</span>
                    </div>
                    <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-primary h-full rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${topic.probability}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button className="w-full justify-between group" asChild>
                  <Link href={`/quiz/${encodeURIComponent(topic.topic)}`}>
                    Start Quiz Session
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )})}
      </div>
    </div>
  )
}
