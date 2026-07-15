import { motion } from "framer-motion";
import { Link } from "wouter";
import { Check, Target, Star, Crown, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInvestmentPlans } from "@/lib/plans";
import { formatNaira } from "@/lib/currency";

const PLAN_ICONS: Record<string, any> = {
  starter: Target,
  silver: Star,
  gold: Gem,
  vip: Crown,
};

export function Pricing() {
  const { plans } = useInvestmentPlans();

  return (
    <section id="plans" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-6">
            Transparent plans. <br className="hidden md:block"/> Disclosed terms.
          </h2>
          <p className="text-lg text-muted-foreground">
            Every plan's daily rate and duration is locked in the moment you invest — future rate changes never affect an investment you've already made.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, i) => {
            const Icon = PLAN_ICONS[plan.id] || Target;
            const popular = plan.id === "gold";
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative bg-white rounded-3xl p-6 border ${popular ? 'border-primary shadow-xl shadow-primary/10' : 'border-border shadow-lg'} flex flex-col`}
              >
                {popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground h-10">{plan.description}</p>
                </div>

                <div className="mb-6 pb-6 border-b border-border">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-secondary">{plan.dailyRatePercent}%</span>
                    <span className="text-sm text-muted-foreground">/ day</span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mt-1">for {plan.durationDays} days</p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-green-600 stroke-[3]" />
                    </div>
                    <span className="text-sm font-medium text-secondary">
                      {formatNaira(plan.minAmount)} – {plan.maxAmount ? formatNaira(plan.maxAmount) : "no upper limit"}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-green-600 stroke-[3]" />
                    </div>
                    <span className="text-sm font-medium text-secondary">Principal returned at maturity</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-green-600 stroke-[3]" />
                    </div>
                    <span className="text-sm font-medium text-secondary">Daily profit credited automatically</span>
                  </li>
                </ul>

                <Link href="/register">
                  <Button
                    size="lg"
                    variant={popular ? "default" : "outline"}
                    className={`w-full rounded-full h-12 ${popular ? 'shadow-md shadow-primary/20' : ''}`}
                  >
                    Get Started
                  </Button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
