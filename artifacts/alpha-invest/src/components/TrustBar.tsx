import { motion } from "framer-motion";
import { ShieldCheck, Wallet, Lock, Clock } from "lucide-react";

const POINTS = [
  { icon: Wallet, label: "Paystack-verified deposits" },
  { icon: ShieldCheck, label: "Disclosed plan terms" },
  { icon: Lock, label: "Firebase-secured accounts" },
  { icon: Clock, label: "1–3 day withdrawal review" },
];

export function TrustBar() {
  return (
    <section className="py-10 bg-white border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-sm font-bold tracking-wider text-muted-foreground uppercase mb-8">
          Built on Real, Verifiable Payments
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {POINTS.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-2 text-secondary font-semibold"
            >
              <point.icon className="w-5 h-5 text-primary" />
              <span className="text-sm md:text-base">{point.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
