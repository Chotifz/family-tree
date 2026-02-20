'use client';

import { useState } from 'react';
import { FamilyMember } from '@/lib/familyData';
import { ChevronDown, ChevronRight, UserCircle, Heart } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';

interface FamilyTreeNodeProps {
  member: FamilyMember;
  isRoot?: boolean;
}

export default function FamilyTreeNode({ member, isRoot = false }: FamilyTreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(isRoot);
  const hasChildren = member.children && member.children.length > 0;

  const toggleExpand = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <motion.div 
      className="family-node"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        onClick={toggleExpand}
        className={`
          flex items-center gap-4 p-4 cursor-pointer border-2
          ${isRoot 
            ? 'bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-400 text-white glow-effect' 
            : 'card-gradient hover:border-primary-300'
          }
          ${hasChildren ? '' : 'cursor-default'}
        `}
      >
        <motion.div 
          className="relative w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-primary-300 to-secondary-300 flex-shrink-0 ring-4 ring-white"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {member.photo ? (
            <Image 
              src={member.photo} 
              alt={member.name}
              fill
              className="object-cover"
            />
          ) : (
            <UserCircle className="w-full h-full text-white" />
          )}
        </motion.div>

        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-lg ${isRoot ? 'text-white' : 'text-gray-900'}`}>
            {member.name}
          </h3>
          {member.spouse && (
            <p className={`text-sm flex items-center gap-1 ${isRoot ? 'text-white/90' : 'text-gray-600'}`}>
              <Heart className="w-3 h-3 fill-current" />
              {member.spouse}
            </p>
          )}
          {hasChildren && (
            <p className={`text-xs mt-1 flex items-center gap-1 ${isRoot ? 'text-white/80' : 'text-gray-500'}`}>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20">
                {member.children!.length} anak
              </span>
            </p>
          )}
        </div>

        {hasChildren && (
          <motion.div
            animate={{ rotate: isExpanded ? 0 : 0 }}
            className={`flex-shrink-0 ${isRoot ? 'text-white' : 'text-primary-600'}`}
          >
            {isExpanded ? (
              <ChevronDown className="w-6 h-6" />
            ) : (
              <ChevronRight className="w-6 h-6" />
            )}
          </motion.div>
        )}
      </Card>

      <AnimatePresence>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="ml-8 mt-4 space-y-3 border-l-4 border-gradient-to-b from-primary-400 via-secondary-400 to-accent-400 pl-6"
          >
            {member.children!.map((child, index) => (
              <motion.div
                key={child.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <FamilyTreeNode member={child} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
