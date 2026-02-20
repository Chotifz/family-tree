'use client';

import { Users, Heart, Baby, TreeDeciduous } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

interface StatsProps {
  totalMembers: number;
  totalCouples: number;
  totalGenerations: number;
  totalChildren: number;
}

export default function Stats({ totalMembers, totalCouples, totalGenerations, totalChildren }: StatsProps) {
  const stats = [
    {
      icon: Users,
      label: 'Total Anggota',
      value: totalMembers,
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      delay: 0,
    },
    {
      icon: Heart,
      label: 'Pasangan',
      value: totalCouples,
      gradient: 'from-pink-500 via-rose-500 to-red-500',
      delay: 0.1,
    },
    {
      icon: TreeDeciduous,
      label: 'Generasi',
      value: totalGenerations,
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      delay: 0.2,
    },
    {
      icon: Baby,
      label: 'Anak',
      value: totalChildren,
      gradient: 'from-purple-500 via-violet-500 to-indigo-500',
      delay: 0.3,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              delay: stat.delay,
              duration: 0.5,
              type: "spring",
              stiffness: 200
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: [0, -1, 1, -1, 0],
              transition: { duration: 0.3 }
            }}
          >
            <Card className={`bg-gradient-to-br ${stat.gradient} border-0 p-6 text-white shadow-2xl cursor-pointer overflow-hidden relative`}>
              {/* Decorative circles */}
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
              
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-white/90 text-sm font-medium mb-1">
                    {stat.label}
                  </p>
                  <motion.p 
                    className="text-4xl font-bold"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      delay: stat.delay + 0.2,
                      type: "spring",
                      stiffness: 300
                    }}
                  >
                    {stat.value}
                  </motion.p>
                </div>
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Icon className="w-16 h-16 text-white/40" strokeWidth={1.5} />
                </motion.div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
