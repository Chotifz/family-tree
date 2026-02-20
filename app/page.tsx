'use client';

import FamilyTreeNode from '@/components/FamilyTreeNode';
import FamilyTreeDiagram from '@/components/FamilyTreeDiagram';
import { familyData } from '@/lib/familyData';
import { TreeDeciduous, UserCog, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen gradient-bg">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-300/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-effect sticky top-0 z-10 border-b"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <TreeDeciduous className="text-primary-600 w-12 h-12" />
              </motion.div>
              <div>
                <h1 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent">
                  Silsilah Keluarga
                </h1>
                <p className="text-gray-600 text-sm mt-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-accent-500" />
                  Keluarga Besar Kasid bin Talam & Sugri binti Surya
                </p>
              </div>
            </motion.div>
            <Link href="/admin">
              <Button variant="gradient" size="lg" className="gap-1 md:gap-2">
                <UserCog className="w-3 h-3 md:w-5 md:h-5" />
                <span className="font-semibold">Admin</span>
              </Button>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl  mx-auto px-3 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <Tabs defaultValue="diagram" className="w-full">
            <div className="flex justify-center">
              <TabsList>
                <TabsTrigger value="diagram" className="gap-2">
                  <TreeDeciduous className="w-4 h-4" />
                  Diagram Pohon
                </TabsTrigger>
                <TabsTrigger value="list" className="gap-2">
                  <UserCog className="w-4 h-4" />
                  List Detail
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Diagram View */}
            <TabsContent value="diagram">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="glass-effect border-2 p-8 overflow-x-auto" style={{ height: 'calc(100vh - 220px)' }}>
                  <div className="mb-8 text-center">
                    <motion.h2 
                      className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent mb-2"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      Diagram Pohon Keluarga
                    </motion.h2>
                    <motion.p 
                      className="text-gray-600 text-xs md:text-sm"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      Visualisasi silsilah keluarga dari kakek hingga cucu
                    </motion.p>
                  </div>

                  <div className="min-w-max pb-8 pt-4">
                    <FamilyTreeDiagram member={familyData} isRoot={true} />
                  </div>
                </Card>
              </motion.div>
            </TabsContent>

            {/* List View */}
            <TabsContent value="list">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="glass-effect border-2 p-8">
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent mb-2">
                      Pohon Keluarga Detail
                    </h2>
                    <p className="text-gray-600">
                      Klik pada nama anggota keluarga untuk melihat keturunannya
                    </p>
                  </div>

                  <FamilyTreeNode member={familyData} isRoot={true} />
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Footer Info */}
        <motion.div 
          className="mt-8 text-center text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-accent-500" />
            Website ini menampilkan silsilah keluarga dari generasi ke generasi
          </p>
          <p className="text-xs mt-2 text-gray-500">
            © 2026 Keluarga Besar Kasid bin Talam
          </p>
        </motion.div>
      </main>
    </div>
  );
}
