import { Link } from 'react-router-dom';
import { questions } from '../data/questions';
import { motion } from 'framer-motion';
import { ChevronRight, FileText, HelpCircle } from 'lucide-react';

export function Home() {
  const largeQuestions = questions.filter((q) => q.type === 'large');
  const smallQuestions = questions.filter((q) => q.type === 'small');

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <section className="text-center space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold tracking-tight"
        >
          রাষ্ট্রবিজ্ঞান <span className="gradient-text">৩য় পত্র</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg"
        >
          আপনার পরীক্ষার প্রস্তুতির জন্য গুরুত্বপূর্ণ প্রশ্ন ও উত্তরসমূহ
        </motion.p>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b pb-2">
          <FileText className="text-primary" />
          <h2 className="text-2xl font-semibold">রচনামূলক প্রশ্ন (বড় প্রশ্ন)</h2>
        </div>
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4 sm:grid-cols-2"
        >
          {largeQuestions.map((q) => (
            <motion.div key={q.id} variants={item}>
              <Link
                to={`/question/${q.id}`}
                className="group block p-6 rounded-2xl bg-card border card-hover"
              >
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-medium text-lg leading-snug group-hover:text-primary transition-colors">
                    {q.title}
                  </h3>
                  <ChevronRight className="shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b pb-2">
          <HelpCircle className="text-secondary" />
          <h2 className="text-2xl font-semibold">সংক্ষিপ্ত প্রশ্ন (ছোট প্রশ্ন)</h2>
        </div>
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4 sm:grid-cols-2"
        >
          {smallQuestions.map((q) => (
            <motion.div key={q.id} variants={item}>
              <Link
                to={`/question/${q.id}`}
                className="group block p-6 rounded-2xl bg-card border card-hover"
              >
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-medium text-lg leading-snug group-hover:text-secondary transition-colors">
                    {q.title}
                  </h3>
                  <ChevronRight className="shrink-0 text-muted-foreground group-hover:text-secondary transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
