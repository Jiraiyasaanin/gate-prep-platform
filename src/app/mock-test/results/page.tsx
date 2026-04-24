"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Trophy, ArrowLeft, Target, Timer, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

function ResultsContent() {
  const searchParams = useSearchParams()
  const score = parseInt(searchParams.get("score") || "0", 10)
  const total = parseInt(searchParams.get("total") || "10", 10)
  const accuracy = Math.round((score / total) * 100) || 0

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-2xl px-4"
    >
      <Card className="border-border/50 shadow-xl overflow-hidden">
        <div className="bg-primary/5 h-32 flex items-center justify-center border-b border-border/50">
          <motion.div
             initial={{ rotate: -10, scale: 0.8 }}
             animate={{ rotate: 0, scale: 1 }}
             transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
          >
            <Trophy className="w-16 h-16 text-primary" />
          </motion.div>
        </div>
        <CardHeader className="text-center pb-2 pt-8">
          <CardTitle className="text-3xl font-bold">Mock Test Complete!</CardTitle>
          <p className="text-muted-foreground mt-2">You completed the Full Syllabus Mock Test.</p>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center p-4 bg-muted/50 rounded-xl">
              <Target className="w-6 h-6 text-emerald-500 mb-2" />
              <span className="text-3xl font-bold">{accuracy}%</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Accuracy</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-muted/50 rounded-xl">
              <CheckCircle2 className="w-6 h-6 text-blue-500 mb-2" />
              <span className="text-3xl font-bold">{score}/{total}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Score</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-muted/50 rounded-xl">
              <Timer className="w-6 h-6 text-orange-500 mb-2" />
              <span className="text-3xl font-bold">30m</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Duration</span>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-lg text-center">
            {accuracy >= 80 ? (
              <p className="font-medium text-primary">Excellent work! You are well prepared for the GATE exam.</p>
            ) : accuracy >= 50 ? (
              <p className="font-medium text-primary">Good job! Review the topics where you made mistakes.</p>
            ) : (
              <p className="font-medium text-primary">Keep going! Identify your weak areas and practice more.</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4 p-8 pt-0 bg-transparent">
          <Button variant="outline" className="w-full text-base h-12" asChild>
            <Link href="/dashboard" className="w-full inline-flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <Button className="w-full text-base h-12 shadow-md" asChild>
            <Link href="/progress" className="w-full inline-flex items-center justify-center">
              View Progress Stats
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

export default function MockTestResultsPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <Suspense fallback={<div className="animate-pulse w-full max-w-2xl h-[500px] bg-muted rounded-xl" />}>
        <ResultsContent />
      </Suspense>
    </div>
  )
}
