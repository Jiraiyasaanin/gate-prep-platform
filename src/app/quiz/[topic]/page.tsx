"use client"

import { useState, use, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, CheckCircle2, XCircle, AlertCircle, ChevronRight, Image as ImageIcon } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import Image from "next/image"
import pyqBankData from "@/data/pyq_bank.json"

// Type definition for parsed JSON questions
type PYQ = {
  id: string;
  year: number;
  question_number: number;
  type: string;
  question: string;
  options?: string[];
  correctAnswer: string | string[] | null;
  explanation: string;
  hasImage: boolean;
  topic: string;
  image_path?: string;
}

export default function QuizPage({ params }: { params: Promise<{ topic: string }> }) {
  // Extract params
  const { topic } = use(params)
  const decodedTopic = decodeURIComponent(topic || "")
  const router = useRouter()

  // State
  const [questions, setQuestions] = useState<PYQ[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  
  // selectedAnswer can be a string (MCQ/NAT) or string[] (MSQ)
  const [selectedAnswer, setSelectedAnswer] = useState<string | string[]>("")
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)

  // Timer state
  const [timeLeft, setTimeLeft] = useState(45 * 60) // 45 minutes in seconds

  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = localStorage.getItem("isAuthenticated")
      if (auth !== "true") {
        router.push("/login")
      }
    }
  }, [router])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // Initialize questions
  useEffect(() => {
    // Filter questions by topic
    const topicQuestions = pyqBankData.filter((q: any) => q.topic?.toLowerCase() === decodedTopic.toLowerCase())
    
    // Fallback to mock data if no questions found for this topic in the parsed dataset
    if (topicQuestions.length > 0) {
      // Shuffle them and take max 15 for a session
      const shuffled = topicQuestions.sort(() => 0.5 - Math.random()).slice(0, 15)
      setQuestions(shuffled as PYQ[])
    } else {
      // Load fallback mocked questions if the PYQ bank doesn't have this topic yet
      setQuestions([
        {
          id: "mock1", year: 2024, question_number: 1, type: "MCQ", topic: decodedTopic,
          question: "Which of the following is a synchronization tool?",
          options: ["Thread", "Pipe", "Semaphore", "Socket"],
          correctAnswer: "Semaphore", hasImage: false,
          explanation: "Semaphores are integer variables used for synchronization.",
          image_path: ""
        }
      ])
    }
  }, [decodedTopic])

  const currentQ = questions[currentIndex]

  // Handlers
  const handleSelectMSQ = (option: string) => {
    if (isAnswered) return
    const currentSelection = Array.isArray(selectedAnswer) ? selectedAnswer : []
    if (currentSelection.includes(option)) {
      setSelectedAnswer(currentSelection.filter(item => item !== option))
    } else {
      setSelectedAnswer([...currentSelection, option])
    }
  }

  const checkAnswer = () => {
    if (!currentQ) return false
    
    if (currentQ.type === "MSQ") {
      const correctArr = Array.isArray(currentQ.correctAnswer) ? currentQ.correctAnswer : typeof currentQ.correctAnswer === "string" ? currentQ.correctAnswer.split(";") : []
      const selArr = Array.isArray(selectedAnswer) ? selectedAnswer : []
      
      // Clean up options to compare just the letter A, B, C, D if it's formatted like "(A) text"
      const getLetter = (opt: string) => {
        const match = opt.match(/^\(([A-D])\)/) || opt.match(/^([A-D])\)/)
        return match ? match[1] : opt
      }
      
      const selLetters = selArr.map(getLetter).sort()
      const correctLetters = correctArr.map(getLetter).sort()
      
      return JSON.stringify(selLetters) === JSON.stringify(correctLetters)
    } 
    
    // MCQ / NAT logic
    if (typeof selectedAnswer === "string" && typeof currentQ.correctAnswer === "string") {
      // For MCQ, we might need to match "Option A" to "A" if answer key provides just "A"
      const selMatch = selectedAnswer.match(/^\(([A-D])\)/) || selectedAnswer.match(/^([A-D])\)/)
      const selLetter = selMatch ? selMatch[1] : selectedAnswer
      const correctAnswersList = currentQ.correctAnswer.split(";")
      
      // Check if the selected letter matches any of the accepted correct answers (sometimes multiple due to marks to all)
      return correctAnswersList.includes(selLetter) || currentQ.correctAnswer === selectedAnswer || currentQ.correctAnswer === "Marks to All"
    }
    
    return false
  }

  const handleSubmit = () => {
    if (!selectedAnswer || (Array.isArray(selectedAnswer) && selectedAnswer.length === 0)) return
    setIsAnswered(true)
    if (checkAnswer()) setScore(score + 1)
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelectedAnswer(questions[currentIndex + 1]?.type === "MSQ" ? [] : "")
      setIsAnswered(false)
    } else {
      router.push(`/quiz/${encodeURIComponent(decodedTopic)}/results?score=${score + (checkAnswer() ? 1 : 0)}&total=${questions.length}`)
    }
  }

  if (!currentQ) {
    return <div className="p-12 text-center text-muted-foreground animate-pulse">Loading previous year questions for {decodedTopic}...</div>
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">{decodedTopic}</h1>
          <p className="text-muted-foreground flex items-center gap-2 mt-1">
            <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider">
              {currentQ.type}
            </span>
            <span className="bg-secondary px-2 py-0.5 rounded text-xs">GATE {currentQ.year}</span>
            <span>Question {currentIndex + 1} of {questions.length}</span>
          </p>
        </div>
        <div className={`flex items-center gap-2 text-muted-foreground bg-secondary/50 px-4 py-2 rounded-full font-mono text-sm ${timeLeft <= 300 ? 'text-red-500 animate-pulse' : ''}`}>
          <Clock className="w-4 h-4" />
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-secondary rounded-t-xl overflow-hidden z-10">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: `${(currentIndex / questions.length) * 100}%` }}
            animate={{ width: `${((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="rounded-t-none border-t-0 shadow-md">
              <CardContent className="p-6 md:p-8">
                
                {/* Text and Math Question Content */}
                <h2 className="text-xl leading-relaxed font-medium mb-6 whitespace-pre-wrap">
                  {currentQ.question}
                </h2>

                {/* Conditional Image Rendering */}
                {currentQ.hasImage && currentQ.image_path && (
                  <div className="mb-8 rounded-lg overflow-hidden border border-border/50 shadow-sm inline-block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={currentQ.image_path} alt="Question Diagram" className="max-w-full h-auto max-h-[400px] object-contain bg-white" />
                  </div>
                )}

                <div className="space-y-3">
                  {currentQ.type === "MCQ" || currentQ.type === "MSQ" ? (
                    currentQ.options?.map((option, idx) => {
                      const isMCQ = currentQ.type === "MCQ"
                      const isSelected = isMCQ ? selectedAnswer === option : (selectedAnswer as string[]).includes(option)
                      
                      // Check correctness - parse letter
                      const optMatch = option.match(/^\(([A-D])\)/) || option.match(/^([A-D])\)/)
                      const optLetter = optMatch ? optMatch[1] : option
                      
                      let isCorrectOption = false
                      if (isMCQ) {
                         const correctArr = typeof currentQ.correctAnswer === 'string' ? currentQ.correctAnswer.split(';') : []
                         isCorrectOption = correctArr.includes(optLetter) || currentQ.correctAnswer === option
                      } else {
                         const correctArr = Array.isArray(currentQ.correctAnswer) ? currentQ.correctAnswer : []
                         isCorrectOption = correctArr.includes(optLetter)
                      }
                      
                      let btnClass = "border-border/50 hover:bg-muted/50 hover:border-border text-left justify-start h-auto py-4 px-6 text-base whitespace-normal"
                      
                      if (isAnswered) {
                        if (isCorrectOption) btnClass = "border-success bg-success/10 text-success hover:bg-success/10 hover:border-success justify-start h-auto py-4 px-6 text-base whitespace-normal"
                        else if (isSelected && !isCorrectOption) btnClass = "border-error bg-error/10 text-error hover:bg-error/10 hover:border-error justify-start h-auto py-4 px-6 text-base whitespace-normal"
                      } else if (isSelected) {
                        btnClass = "border-primary bg-primary/5 text-primary hover:bg-primary/5 hover:border-primary justify-start h-auto py-4 px-6 text-base whitespace-normal ring-1 ring-primary"
                      }

                      return (
                        <Button
                          key={idx}
                          variant="outline"
                          className={`w-full ${btnClass}`}
                          onClick={() => {
                            if (!isAnswered) {
                              isMCQ ? setSelectedAnswer(option) : handleSelectMSQ(option)
                            }
                          }}
                          disabled={isAnswered}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span>{option}</span>
                            {isAnswered && isCorrectOption && <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 ml-4" />}
                            {isAnswered && isSelected && !isCorrectOption && <XCircle className="w-5 h-5 text-error flex-shrink-0 ml-4" />}
                          </div>
                        </Button>
                      )
                    })
                  ) : (
                    <div className="space-y-4">
                      <Label htmlFor="nat-answer">Enter your numerical answer</Label>
                      <Input 
                        id="nat-answer"
                        type="number" 
                        step="any"
                        placeholder="e.g. 42.5" 
                        className="max-w-xs text-lg h-12"
                        value={selectedAnswer as string}
                        onChange={(e) => !isAnswered && setSelectedAnswer(e.target.value)}
                        disabled={isAnswered}
                      />
                      {isAnswered && (
                        <div className={`flex items-center gap-2 mt-4 ${checkAnswer() ? "text-success" : "text-error"}`}>
                          {checkAnswer() ? (
                            <><CheckCircle2 className="w-5 h-5" /> <span className="font-medium">Correct</span></>
                          ) : (
                            <><XCircle className="w-5 h-5" /> <span className="font-medium">Incorrect. The answer is {typeof currentQ.correctAnswer === 'string' ? currentQ.correctAnswer : JSON.stringify(currentQ.correctAnswer)}</span></>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-8 bg-secondary/50 rounded-lg p-6 border border-border/50"
                  >
                    <h4 className="flex items-center gap-2 font-semibold mb-2">
                      <AlertCircle className="w-5 h-5 text-primary" />
                      Explanation
                    </h4>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {currentQ.explanation}
                    </p>
                  </motion.div>
                )}
              </CardContent>
              <CardFooter className="bg-muted/30 p-6 flex justify-between border-t border-border/50">
                <Button variant="ghost" onClick={() => router.push('/dashboard')}>
                  Quit Session
                </Button>
                {!isAnswered ? (
                  <Button onClick={handleSubmit} disabled={!selectedAnswer || (Array.isArray(selectedAnswer) && selectedAnswer.length === 0)} className="px-8 shadow-md">
                    Submit Answer
                  </Button>
                ) : (
                  <Button onClick={handleNext} className="px-8 shadow-md">
                    {currentIndex < questions.length - 1 ? "Next Question" : "View Results"}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </CardFooter>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
