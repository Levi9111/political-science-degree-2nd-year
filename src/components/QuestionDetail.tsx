import { useParams, Link, useNavigate } from 'react-router-dom';
import { questions } from '../data/questions';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Share2 } from 'lucide-react';
import { useEffect } from 'react';

export function QuestionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const question = questions.find((q) => q.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!question) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-2xl font-bold">প্রশ্নটি পাওয়া যায়নি</h2>
        <Link to="/" className="text-primary hover:underline flex items-center justify-center gap-2">
          <ArrowLeft size={20} /> হোম পেজে ফিরে যান
        </Link>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: question.title,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={20} /> ফিরে যান
        </button>
        <button
          onClick={handleShare}
          className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          title="Share"
        >
          <Share2 size={20} />
        </button>
      </div>

      <article className="space-y-8">
        <header className="space-y-4">
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
            question.type === 'large' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
          }`}>
            {question.type === 'large' ? 'রচনামূলক প্রশ্ন' : 'সংক্ষিপ্ত প্রশ্ন'}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            {question.title}
          </h1>
        </header>

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
          <section className="bg-muted/30 p-6 rounded-2xl border-l-4 border-primary">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <BookOpen size={20} className="text-primary" /> ভূমিকা
            </h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              {question.introduction}
            </p>
          </section>

          <div className="space-y-10">
            {question.points.map((point, index) => (
              <section key={index} className="space-y-3">
                <h3 className="text-xl font-bold text-primary">
                  {point.title}
                </h3>
                <p className="text-lg leading-relaxed text-foreground/80">
                  {point.content}
                </p>
              </section>
            ))}
          </div>

          <section className="bg-primary/5 p-6 rounded-2xl border border-primary/20">
            <h2 className="text-xl font-bold mb-3">উপসংহার</h2>
            <p className="text-lg leading-relaxed italic text-foreground/90">
              {question.conclusion}
            </p>
          </section>
        </div>
      </article>

      <div className="pt-12 border-t flex justify-center">
        <Link
          to="/"
          className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
        >
          আরও প্রশ্ন দেখুন
        </Link>
      </div>
    </motion.div>
  );
}
