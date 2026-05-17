"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Ruler, Move, ArrowRight, Weight, Zap, StretchHorizontal,
  Waves, Layers, Plug, CircuitBoard, Atom, Radio,
  BookOpen, Calculator, Brain, Lightbulb, Clock, ChevronDown,
  ChevronUp, ChevronRight, RotateCcw, CheckCircle2,
  AlertTriangle, GraduationCap, Search, Sparkles, Target,
  Copy, Check, Menu, X, Flame, Timer,
  ListChecks, Trophy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  topics,
  examTips,
  importantConstants,
  siPrefixes,
  emSpectrum,
  type Topic,
  type Formula,
  type Definition,
} from "@/lib/physics-data";

// ─── Icon mapping ───
const iconMap: Record<string, React.ElementType> = {
  Ruler, Move, ArrowRight, Weight, Zap, StretchHorizontal,
  Waves, Layers, Plug, CircuitBoard, Atom, Radio,
};

// ─── Countdown Timer ───
function ExamCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Exam in 3 days from now
    const examDate = new Date();
    examDate.setDate(examDate.getDate() + 3);
    examDate.setHours(9, 0, 0, 0);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = examDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-3 sm:gap-4 justify-center">
      {[
        { value: timeLeft.days, label: "Days" },
        { value: timeLeft.hours, label: "Hours" },
        { value: timeLeft.minutes, label: "Mins" },
        { value: timeLeft.seconds, label: "Secs" },
      ].map((item) => (
        <div key={item.label} className="text-center">
          <div className="bg-card border-2 border-primary/20 rounded-xl px-3 py-2 sm:px-5 sm:py-3 min-w-[60px] sm:min-w-[80px] shadow-lg">
            <div className="text-2xl sm:text-3xl font-bold text-primary tabular-nums">
              {String(item.value).padStart(2, "0")}
            </div>
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Topic Card (Dashboard) ───
function TopicCard({ topic, onClick }: { topic: Topic; onClick: () => void }) {
  const Icon = iconMap[topic.icon] || BookOpen;
  return (
    <Card
      className="cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all duration-200 group"
      onClick={onClick}
    >
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className={`rounded-lg p-2 sm:p-3 bg-primary/10 text-primary shrink-0`}>
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="secondary" className="text-xs shrink-0">
                Ch {topic.number}
              </Badge>
            </div>
            <h3 className="font-semibold text-sm sm:text-base truncate">{topic.title}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              {topic.formulas.length} formulas · {topic.definitions.length} definitions · {topic.subtopics.length} sections
            </p>
          </div>
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground group-hover:text-primary transition-colors mt-1 shrink-0" />
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Dashboard Section ───
function DashboardSection({ onNavigateToTopic }: { onNavigateToTopic: (topicId: string) => void }) {
  const totalFormulas = topics.reduce((sum, t) => sum + t.formulas.length, 0);
  const totalDefinitions = topics.reduce((sum, t) => sum + t.definitions.length, 0);
  const totalSubtopics = topics.reduce((sum, t) => sum + t.subtopics.length, 0);

  const stats = [
    { label: "Topics", value: topics.length, icon: BookOpen, color: "text-primary" },
    { label: "Subtopics", value: totalSubtopics, icon: ListChecks, color: "text-amber-600 dark:text-amber-400" },
    { label: "Formulas", value: totalFormulas, icon: Calculator, color: "text-rose-600 dark:text-rose-400" },
    { label: "Definitions", value: totalDefinitions, icon: Brain, color: "text-violet-600 dark:text-violet-400" },
  ];

  return (
    <div className="space-y-6">
      {/* Countdown */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background overflow-hidden relative">
        <CardContent className="p-6 sm:p-8 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-primary pulse-gentle" />
            <h2 className="text-lg sm:text-xl font-bold">Exam Countdown</h2>
          </div>
          <p className="text-muted-foreground text-sm mb-6">Time remaining until your AS Physics 9702 exam</p>
          <ExamCountdown />
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            <Badge variant="outline" className="gap-1">
              <Flame className="h-3 w-3 text-orange-500" />
              Urgent: 3 days left!
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Target className="h-3 w-3 text-primary" />
              Focus on weak topics first
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="text-center">
              <CardContent className="p-4">
                <Icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Tips */}
      <Card className="border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h3 className="font-bold text-amber-800 dark:text-amber-300">3-Day Revision Strategy</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { day: "Day 1", title: "Master Fundamentals", desc: "Review ALL formulas & definitions. Focus on Chapters 1-6. Do past paper MCQs." },
              { day: "Day 2", title: "Advanced Topics", desc: "Cover Chapters 7-12. Practice graph skills. Work through structured questions." },
              { day: "Day 3", title: "Full Practice", desc: "Complete 2+ full past papers timed. Review mark schemes. Sleep well!" },
            ].map((d) => (
              <div key={d.day} className="space-y-1">
                <Badge variant="secondary" className="bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200">
                  {d.day}
                </Badge>
                <h4 className="font-semibold text-sm">{d.title}</h4>
                <p className="text-xs text-muted-foreground">{d.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* All Topics */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          All AS Topics
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} onClick={() => onNavigateToTopic(topic.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Topics Section (with Notes) ───
function TopicsSection({ initialTopicId }: { initialTopicId?: string }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedTopic, setExpandedTopic] = useState<string | null>(initialTopicId || null);

  const filteredTopics = useMemo(() => {
    if (!searchQuery.trim()) return topics;
    const q = searchQuery.toLowerCase();
    return topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtopics.some((s) => s.title.toLowerCase().includes(q) || s.content.some((c) => c.toLowerCase().includes(q)))
    );
  }, [searchQuery]);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search topics, subtopics, concepts..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filteredTopics.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            No topics found for &quot;{searchQuery}&quot;
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {filteredTopics.map((topic) => {
          const Icon = iconMap[topic.icon] || BookOpen;
          const isExpanded = expandedTopic === topic.id;

          return (
            <Card key={topic.id} className={`transition-all duration-200 ${isExpanded ? "shadow-lg border-primary/30" : ""}`}>
              <CardContent className="p-0">
                <button
                  className="w-full p-4 sm:p-5 flex items-center gap-3 sm:gap-4 text-left hover:bg-muted/50 transition-colors rounded-lg"
                  onClick={() => setExpandedTopic(isExpanded ? null : topic.id)}
                >
                  <div className="rounded-lg p-2 sm:p-3 bg-primary/10 text-primary shrink-0">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <Badge variant="secondary" className="text-xs shrink-0">
                        Ch {topic.number}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {topic.formulas.length} formulas · {topic.definitions.length} definitions
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base">{topic.title}</h3>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-4 border-t">
                    {/* Subtopics */}
                    <Accordion type="multiple" className="pt-3">
                      {topic.subtopics.map((sub, idx) => (
                        <AccordionItem key={idx} value={`${topic.id}-${idx}`}>
                          <AccordionTrigger className="text-sm sm:text-base font-medium">
                            {sub.title}
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-3 pl-1">
                              {sub.content.map((paragraph, pIdx) => (
                                <p key={pIdx} className="text-sm leading-relaxed text-muted-foreground">
                                  {paragraph}
                                </p>
                              ))}
                              {sub.keyPoints && (
                                <div className="mt-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                                  <h4 className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">
                                    Key Points
                                  </h4>
                                  <ul className="space-y-1.5">
                                    {sub.keyPoints.map((point, kIdx) => (
                                      <li key={kIdx} className="text-sm flex items-start gap-2">
                                        <CheckCircle2 className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                                        <span>{point}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>

                    {/* Quick Formulas for this topic */}
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <h4 className="text-xs font-bold uppercase tracking-wider mb-2 text-muted-foreground">
                        Key Formulas in This Topic
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {topic.formulas.slice(0, 4).map((f, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-sm">
                            <span className="font-mono text-primary font-semibold shrink-0">{f.formula}</span>
                            <span className="text-muted-foreground truncate">— {f.name}</span>
                          </div>
                        ))}
                        {topic.formulas.length > 4 && (
                          <span className="text-xs text-muted-foreground">
                            +{topic.formulas.length - 4} more formulas (see Formula Sheet tab)
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Exam Tips for this topic */}
                    {topic.examTips && topic.examTips.length > 0 && (
                      <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800/50">
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-2 text-amber-700 dark:text-amber-400 flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          Exam Tips
                        </h4>
                        <ul className="space-y-1">
                          {topic.examTips.map((tip, tIdx) => (
                            <li key={tIdx} className="text-sm text-amber-800 dark:text-amber-300 flex items-start gap-2">
                              <span className="shrink-0">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── Formula Display Card ───
function FormulaCard({ formula, topicName }: { formula: Formula; topicName: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${formula.name}: ${formula.formula}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="p-3 sm:p-4 rounded-lg border bg-card hover:shadow-sm transition-all group">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-sm mb-1">{formula.name}</div>
          <div className="font-mono text-base sm:text-lg text-primary font-bold bg-primary/5 px-3 py-2 rounded-md border border-primary/10">
            {formula.formula}
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {formula.units && (
              <Badge variant="outline" className="text-xs font-mono">
                Units: {formula.units}
              </Badge>
            )}
            {formula.notes && (
              <Badge variant="secondary" className="text-xs">
                {formula.notes}
              </Badge>
            )}
          </div>
        </div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-md hover:bg-muted transition-colors opacity-0 group-hover:opacity-100 shrink-0"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
              </button>
            </TooltipTrigger>
            <TooltipContent>{copied ? "Copied!" : "Copy formula"}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}

// ─── Formula Sheet Section ───
function FormulaSheetSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");

  const allFormulas = useMemo(() => {
    return topics.flatMap((topic) =>
      topic.formulas.map((formula) => ({ ...formula, topicName: topic.title, topicId: topic.id, topicNumber: topic.number }))
    );
  }, []);

  const filteredFormulas = useMemo(() => {
    let results = allFormulas;

    if (selectedTopic !== "all") {
      results = results.filter((f) => f.topicId === selectedTopic);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (f) => f.name.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q) || f.topicName.toLowerCase().includes(q)
      );
    }

    return results;
  }, [allFormulas, selectedTopic, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search formulas..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Badge
            variant={selectedTopic === "all" ? "default" : "outline"}
            className="cursor-pointer shrink-0"
            onClick={() => setSelectedTopic("all")}
          >
            All ({allFormulas.length})
          </Badge>
          {topics.map((t) => (
            <Badge
              key={t.id}
              variant={selectedTopic === t.id ? "default" : "outline"}
              className="cursor-pointer shrink-0"
              onClick={() => setSelectedTopic(t.id)}
            >
              Ch{t.number} ({t.formulas.length})
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Calculator className="h-4 w-4" />
        <span>{filteredFormulas.length} formula{filteredFormulas.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredFormulas.map((formula, idx) => (
          <FormulaCard key={`${formula.topicId}-${idx}`} formula={formula} topicName={formula.topicName} />
        ))}
      </div>
    </div>
  );
}

// ─── Flashcard Component ───
function Flashcard({ definition, onPrev, onNext, currentIndex, total }: {
  definition: Definition;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  total: number;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="max-w-lg mx-auto space-y-4">
      {/* Progress */}
      <div className="flex items-center gap-3">
        <Progress value={((currentIndex + 1) / total) * 100} className="flex-1" />
        <span className="text-sm text-muted-foreground font-mono">
          {currentIndex + 1}/{total}
        </span>
      </div>

      {/* Card */}
      <div
        className="flashcard-container cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        style={{ minHeight: "220px" }}
      >
        <div className={`flashcard-inner w-full ${isFlipped ? "flipped" : ""}`} style={{ minHeight: "220px" }}>
          {/* Front - Term */}
          <div className="flashcard-front w-full h-full">
            <Card className="w-full border-2 border-primary/20 hover:border-primary/40 transition-colors" style={{ minHeight: "220px" }}>
              <CardContent className="flex flex-col items-center justify-center p-6 sm:p-8 text-center" style={{ minHeight: "220px" }}>
                <Brain className="h-8 w-8 text-primary mb-3" />
                <h3 className="text-xl sm:text-2xl font-bold">{definition.term}</h3>
                <p className="text-sm text-muted-foreground mt-3">Click to reveal definition</p>
              </CardContent>
            </Card>
          </div>

          {/* Back - Definition */}
          <div className="flashcard-back w-full h-full absolute inset-0">
            <Card className="w-full border-2 border-primary/40 bg-primary/5" style={{ minHeight: "220px" }}>
              <CardContent className="flex flex-col items-center justify-center p-6 sm:p-8 text-center" style={{ minHeight: "220px" }}>
                <Sparkles className="h-6 w-6 text-primary mb-3" />
                <h4 className="font-semibold text-primary mb-2">{definition.term}</h4>
                <p className="text-base leading-relaxed">{definition.definition}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <Button variant="outline" size="sm" onClick={onPrev} disabled={currentIndex === 0}>
          <ChevronRight className="h-4 w-4 rotate-180" />
          Previous
        </Button>
        <Button variant="outline" size="sm" onClick={() => setIsFlipped(!isFlipped)}>
          <RotateCcw className="h-4 w-4" />
          Flip
        </Button>
        <Button variant="outline" size="sm" onClick={onNext} disabled={currentIndex === total - 1}>
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// ─── Definitions Section ───
function DefinitionsSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"flashcards" | "list">("flashcards");

  const allDefinitions = useMemo(() => {
    return topics.flatMap((topic) =>
      topic.definitions.map((def) => ({ ...def, topicName: topic.title, topicId: topic.id, topicNumber: topic.number }))
    );
  }, []);

  const filteredDefinitions = useMemo(() => {
    let results = allDefinitions;

    if (selectedTopic !== "all") {
      results = results.filter((d) => d.topicId === selectedTopic);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (d) => d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q)
      );
    }

    return results;
  }, [allDefinitions, selectedTopic, searchQuery]);



  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search definitions..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "flashcards" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("flashcards")}
          >
            <Brain className="h-4 w-4 mr-1" />
            Flashcards
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <ListChecks className="h-4 w-4 mr-1" />
            List
          </Button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        <Badge
          variant={selectedTopic === "all" ? "default" : "outline"}
          className="cursor-pointer shrink-0"
          onClick={() => setSelectedTopic("all")}
        >
          All ({allDefinitions.length})
        </Badge>
        {topics.map((t) => (
          <Badge
            key={t.id}
            variant={selectedTopic === t.id ? "default" : "outline"}
            className="cursor-pointer shrink-0"
            onClick={() => setSelectedTopic(t.id)}
          >
            Ch{t.number} ({t.definitions.length})
          </Badge>
        ))}
      </div>

      {filteredDefinitions.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            No definitions found
          </CardContent>
        </Card>
      ) : viewMode === "flashcards" ? (
        <Flashcard
          definition={filteredDefinitions[currentIndex]}
          onPrev={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          onNext={() => setCurrentIndex(Math.min(filteredDefinitions.length - 1, currentIndex + 1))}
          currentIndex={currentIndex}
          total={filteredDefinitions.length}
          key={`${selectedTopic}-${searchQuery}-${currentIndex}`}
        />
      ) : (
        <div className="space-y-2">
          {filteredDefinitions.map((def, idx) => (
            <Card key={idx}>
              <CardContent className="p-4 flex flex-col sm:flex-row gap-2 sm:gap-4">
                <div className="font-semibold text-primary shrink-0 min-w-[140px]">{def.term}</div>
                <Separator orientation="vertical" className="hidden sm:block h-auto" />
                <p className="text-sm text-muted-foreground">{def.definition}</p>
                <Badge variant="outline" className="text-xs shrink-0 self-start">
                  Ch{def.topicNumber}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Exam Tips Section ───
function ExamTipsSection() {
  return (
    <div className="space-y-4">
      <Accordion type="multiple" defaultValue={["0", "4"]}>
        {examTips.map((tipCategory, idx) => (
          <AccordionItem key={idx} value={String(idx)}>
            <AccordionTrigger className="text-base font-semibold">
              <div className="flex items-center gap-2">
                {idx === 0 && <GraduationCap className="h-5 w-5 text-primary" />}
                {idx === 1 && <CheckCircle2 className="h-5 w-5 text-primary" />}
                {idx === 2 && <Target className="h-5 w-5 text-primary" />}
                {idx === 3 && <ListChecks className="h-5 w-5 text-primary" />}
                {idx === 4 && <Timer className="h-5 w-5 text-primary" />}
                {idx === 5 && <AlertTriangle className="h-5 w-5 text-primary" />}
                <span>{tipCategory.category}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 pl-1">
                {tipCategory.tips.map((tip, tIdx) => (
                  <div
                    key={tIdx}
                    className={`p-3 rounded-lg text-sm ${
                      idx === 5
                        ? "bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50"
                        : idx === 4
                        ? "bg-primary/5 border border-primary/10"
                        : "bg-muted/50 border"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-muted-foreground shrink-0">{tIdx + 1}.</span>
                      <span className="leading-relaxed">{tip}</span>
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

// ─── Reference Data Section ───
function ReferenceSection() {
  return (
    <div className="space-y-6">
      {/* Important Constants */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Important Constants
          </CardTitle>
          <CardDescription>Must-know values for your exam</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-3 font-semibold">Quantity</th>
                  <th className="text-left py-2 px-3 font-semibold">Symbol</th>
                  <th className="text-left py-2 px-3 font-semibold">Value</th>
                </tr>
              </thead>
              <tbody>
                {importantConstants.map((c, idx) => (
                  <tr key={idx} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="py-2 px-3">{c.name}</td>
                    <td className="py-2 px-3 font-mono text-primary">{c.symbol}</td>
                    <td className="py-2 px-3 font-mono">{c.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* SI Prefixes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            SI Prefixes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {siPrefixes.map((p, idx) => (
              <div key={idx} className="p-3 rounded-lg border text-center">
                <div className="text-lg font-bold text-primary">{p.symbol}</div>
                <div className="text-xs text-muted-foreground">{p.prefix}</div>
                <div className="text-xs font-mono mt-0.5">{p.power}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* EM Spectrum */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Waves className="h-5 w-5 text-primary" />
            Electromagnetic Spectrum
          </CardTitle>
          <CardDescription>All EM waves travel at c = 3.00 × 10⁸ m/s in vacuum</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 font-semibold">Type</th>
                  <th className="text-left py-2 px-2 font-semibold">Wavelength</th>
                  <th className="text-left py-2 px-2 font-semibold hidden sm:table-cell">Frequency</th>
                  <th className="text-left py-2 px-2 font-semibold">Use</th>
                  <th className="text-left py-2 px-2 font-semibold hidden md:table-cell">Hazard</th>
                </tr>
              </thead>
              <tbody>
                {emSpectrum.map((item, idx) => (
                  <tr key={idx} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="py-2 px-2 font-semibold">{item.type}</td>
                    <td className="py-2 px-2 font-mono text-xs">{item.wavelength}</td>
                    <td className="py-2 px-2 font-mono text-xs hidden sm:table-cell">{item.frequency}</td>
                    <td className="py-2 px-2">{item.use}</td>
                    <td className="py-2 px-2 text-red-600 dark:text-red-400 hidden md:table-cell">{item.hazard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Main Page ───
export default function PhysicsRevisionPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navigateToTopic, setNavigateToTopic] = useState<string | undefined>(undefined);

  const handleNavigateToTopic = useCallback((topicId: string) => {
    setNavigateToTopic(topicId);
    setActiveTab("topics");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (navigateToTopic) {
      const timer = setTimeout(() => setNavigateToTopic(undefined), 100);
      return () => clearTimeout(timer);
    }
  }, [navigateToTopic]);

  const tabs = [
    { value: "dashboard", label: "Dashboard", icon: GraduationCap },
    { value: "topics", label: "Notes", icon: BookOpen },
    { value: "formulas", label: "Formulas", icon: Calculator },
    { value: "definitions", label: "Definitions", icon: Brain },
    { value: "exam-tips", label: "Exam Tips", icon: Lightbulb },
    { value: "reference", label: "Reference", icon: Sparkles },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-primary flex items-center justify-center">
                <Atom className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-bold leading-tight">AS Physics 9702</h1>
                <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight hidden sm:block">
                  Complete Revision Hub
                </p>
              </div>
            </div>

            {/* Desktop Tabs */}
            <nav className="hidden md:flex items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <Button
                    key={tab.value}
                    variant={activeTab === tab.value ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveTab(tab.value)}
                    className="gap-1.5"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </Button>
                );
              })}
            </nav>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t py-3 space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <Button
                    key={tab.value}
                    variant={activeTab === tab.value ? "default" : "ghost"}
                    size="sm"
                    className="w-full justify-start gap-2"
                    onClick={() => {
                      setActiveTab(tab.value);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </Button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === "dashboard" && (
          <DashboardSection onNavigateToTopic={handleNavigateToTopic} />
        )}
        {activeTab === "topics" && <TopicsSection initialTopicId={navigateToTopic} key={navigateToTopic || "none"} />}
        {activeTab === "formulas" && <FormulaSheetSection />}
        {activeTab === "definitions" && <DefinitionsSection key={`${activeTab}`} />}
        {activeTab === "exam-tips" && <ExamTipsSection />}
        {activeTab === "reference" && <ReferenceSection />}
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Atom className="h-4 w-4 text-primary" />
              <span>AS Physics 9702 Revision Hub</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>Cambridge International AS & A Level</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Trophy className="h-3 w-3 text-amber-500" />
                Good luck on your exam!
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
