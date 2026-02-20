'use client';

import { FamilyMember } from '@/lib/familyData';
import { FaUserCircle } from 'react-icons/fa';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface FamilyTreeDiagramProps {
  member: FamilyMember;
  isRoot?: boolean;
}

const CARD_WIDTH = 72; // px — lebih compact
const CARD_GAP = 8;    // px — lebih rapat
const LINE_H = 16;     // px — tinggi garis vertikal (h-4)

/**
 * Hitung lebar total subtree secara rekursif.
 * - Leaf node (tidak punya anak) → CARD_WIDTH
 * - Node dengan anak → jumlah lebar subtree semua anak + gap di antaranya
 *   (minimal CARD_WIDTH supaya parent card-nya muat)
 */
function getSubtreeWidth(member: FamilyMember): number {
  if (!member.children || member.children.length === 0) {
    return CARD_WIDTH;
  }
  const childrenTotal = member.children.reduce(
    (sum, child) => sum + getSubtreeWidth(child),
    0
  );
  const gaps = (member.children.length - 1) * CARD_GAP;
  return Math.max(CARD_WIDTH, childrenTotal + gaps);
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 20 },
  },
};

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export default function FamilyTreeDiagram({ member, isRoot = false }: FamilyTreeDiagramProps) {
  const hasChildren = member.children && member.children.length > 0;
  const childCount = member.children?.length ?? 0;

  // Lebar subtree tiap anak
  const childWidths = member.children?.map(getSubtreeWidth) ?? [];

  // Lebar total children row
  const totalChildrenWidth =
    childWidths.reduce((sum, w) => sum + w, 0) +
    Math.max(0, childCount - 1) * CARD_GAP;

  // Hitung offset kiri dan center-x tiap subtree anak
  // dalam koordinat lokal children container (left = 0)
  const childLeftOffsets: number[] = [];
  const childCenterXs: number[] = [];
  let cursor = 0;
  for (let i = 0; i < childCount; i++) {
    childLeftOffsets.push(cursor);
    childCenterXs.push(cursor + childWidths[i] / 2);
    cursor += childWidths[i] + CARD_GAP;
  }

  // Garis horizontal: dari center child pertama → center child terakhir
  const lineLeft = childCenterXs[0] ?? 0;
  const lineWidth = (childCenterXs[childCount - 1] ?? 0) - lineLeft;

  // Lebar subtree member ini sendiri (untuk set width container & center parent card)
  const mySubtreeWidth = getSubtreeWidth(member);

  return (
    <div className="flex flex-col items-center" style={{ width: mySubtreeWidth }}>

      {/* ── Parent card (selalu di tengah subtree-nya) ── */}
      <div className="relative flex justify-center" style={{ width: mySubtreeWidth }}>
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.05, rotate: [0, -1, 1, 0] }}
          whileTap={{ scale: 0.95 }}
          style={{ width: CARD_WIDTH }}
          className={`
            flex flex-col items-center gap-0.5 p-1.5 rounded-lg
            ${isRoot
              ? 'bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-400 text-white shadow-2xl glow-effect'
              : 'card-gradient shadow-lg hover:shadow-2xl border-2 border-white'
            }
            transition-all duration-300 cursor-pointer
          `}
        >
          <motion.div
            className="relative w-7 h-7 rounded-full overflow-hidden bg-gradient-to-br from-primary-300 to-secondary-300 ring-2 ring-white"
            whileHover={{ scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            {member.photo ? (
              <Image src={member.photo} alt={member.name} fill className="object-cover" />
            ) : (
              <FaUserCircle className="w-full h-full text-white" />
            )}
          </motion.div>

          <div className="text-center w-full">
            <p className={`text-[9px] font-bold truncate leading-tight ${isRoot ? 'text-white' : 'text-gray-900'}`}>
              {member.name}
            </p>
            {member.spouse && (
              <p className={`text-[7px] truncate leading-tight ${isRoot ? 'text-white/90' : 'text-gray-600'}`}>
                ♥ {member.spouse}
              </p>
            )}
          </div>
        </motion.div>

        {/* Garis vertikal turun dari card parent ke horizontal connector */}
        {hasChildren && (
          <motion.div
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            className="absolute w-0.5 h-4 bg-gradient-to-b from-primary-400 via-secondary-400 to-accent-400 origin-top rounded-full"
            style={{ top: '100%', left: '50%', transform: 'translateX(-50%)' }}
          />
        )}
      </div>

      {/* ── Children row ── */}
      {hasChildren && (
        <div
          className="relative mt-4"
          style={{ width: totalChildrenWidth, height: 'fit-content' }}
        >
          {/* Garis horizontal dari center anak pertama ke center anak terakhir */}
          {childCount > 1 && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="absolute h-0.5 bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 rounded-full"
              style={{
                top: `-${LINE_H}px`,
                left: `${lineLeft}px`,
                width: `${lineWidth}px`,
                transformOrigin: 'left center',
              }}
            />
          )}

          {/* Tiap child diposisikan absolute sesuai offset subtree-nya */}
          <div className="relative">
            {member.children!.map((child, index) => (
              <div
                key={child.id}
                style={{
                  position: 'absolute',
                  left: `${childLeftOffsets[index]}px`,
                  top: 0,
                  width: `${childWidths[index]}px`,
                }}
              >
                {/* Garis vertikal dari horizontal connector turun ke card anak */}
                {childCount > 1 && (
                  <motion.div
                    variants={lineVariants}
                    initial="hidden"
                    animate="visible"
                    className="absolute w-0.5 h-4 bg-gradient-to-b from-primary-400 via-secondary-400 to-accent-400 origin-top rounded-full"
                    style={{
                      top: `-${LINE_H}px`,
                      left: '50%',
                      transform: 'translateX(-50%)',
                    }}
                  />
                )}

                <FamilyTreeDiagram member={child} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
