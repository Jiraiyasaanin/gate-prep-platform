"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, BrainCircuit, Target, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"

const features = [
  {
    name: "Predictive Analytics",
    description: "Our AI analyzes 15 years of GATE CSE data to predict which topics will appear in your exam.",
    icon: BrainCircuit,
  },
  {
    name: "Adaptive Quizzes",
    description: "Questions are dynamically generated for you based on the GATE difficulty and syllabus.",
    icon: Target,
  },
  {
    name: "Deep Insights",
    description: "Track your week-over-week performance and identify weak areas automatically.",
    icon: TrendingUp,
  },
]

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 flex flex-col items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl space-y-6 flex flex-col items-center"
        >
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-2">
            🚀 The Smartest Way to Crack GATE CSE
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Stop Guessing. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500">
              Start Strategizing.
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mt-4">
            GATE Prep Platform uses 15 years of previous year paper data to surface the topics most likely to be tested, delivering targeted, adaptive practice exactly where it matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link href="/register">
              <Button size="lg" className="h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="h-12 px-8 text-base shadow-sm">
                View Probabilities
              </Button>
            </Link>
            <Link href="/mock-test">
              <Button variant="secondary" size="lg" className="h-12 px-8 text-base shadow-md border border-primary/20 bg-primary/5 hover:bg-primary/10">
                Take Free Mock Test
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Feature Section */}
      <section className="w-full max-w-7xl px-4 py-20 pb-32">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
            >
              <Card className="h-full border-border/50 bg-card hover:bg-muted/50 transition-colors">
                <CardContent className="p-8 space-y-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Free Study Materials Section */}
      <section className="w-full max-w-7xl px-4 py-20 pb-32 border-t border-border/50">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Free Study Materials</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kickstart your GATE CSE preparation with these handpicked legendary open-source resources.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "NPTEL CS Lectures",
              description: "Professors from IITs conduct deep algorithmic classes.",
              link: "https://nptel.ac.in/",
              tags: ["Video", "IIT"]
            },
            {
              title: "GeeksforGeeks GATE",
              description: "Short notes and problem-solving tricks for GATE CS.",
              link: "https://www.geeksforgeeks.org/gate-cs-notes-gq/",
              tags: ["Notes", "Practice"]
            },
            {
              title: "GATE CSE Syllabus",
              description: "The official updated complete syllabus.",
              link: "https://www.geeksforgeeks.org/gate-2026-syllabus-for-cse-computer-science-engineering/",
              tags: ["Official", "Detailed"]
            },
            {
              title: "MIT OpenCourseWare",
              description: "Advanced topics in Algorithms and Computer Systems.",
              link: "https://ocw.mit.edu/search/?q=computer+science",
              tags: ["Video", "MIT"]
            }
          ].map((material, index) => (
            <motion.div
              key={material.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full border-border/50 bg-card hover:border-primary/50 transition-all flex flex-col group cursor-pointer" onClick={() => { if(typeof window !== 'undefined') window.open(material.link, '_blank')}}>
                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="flex gap-2 mb-4">
                    {material.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-secondary text-secondary-foreground">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{material.title}</h3>
                  <p className="text-sm text-muted-foreground flex-1 mb-4">{material.description}</p>
                  <div className="flex items-center text-sm font-medium text-primary mt-auto">
                    Access Link <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
