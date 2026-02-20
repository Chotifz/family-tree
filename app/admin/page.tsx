'use client';

import { useState } from 'react';
import { FamilyMember, familyData } from '@/lib/familyData';
import { Plus, Edit, Trash2, ArrowLeft, UserCircle, Save } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Stats from '@/components/Stats';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function AdminPage() {
  const [members, setMembers] = useState<FamilyMember[]>([familyData]);
  const [isAddingMember, setIsAddingMember] = useState(false);
  const [editingMember, setEditingMember] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    spouse: '',
    photo: '',
    parentId: '',
  });

  const getAllMembers = (member: FamilyMember): FamilyMember[] => {
    let allMembers = [member];
    if (member.children) {
      member.children.forEach(child => {
        allMembers = [...allMembers, ...getAllMembers(child)];
      });
    }
    return allMembers;
  };

  const allFamilyMembers = getAllMembers(familyData);
  const totalMembers = allFamilyMembers.length;
  const totalCouples = allFamilyMembers.filter(m => m.spouse).length;
  const totalGenerations = Math.max(...allFamilyMembers.map(m => m.generation)) + 1;
  const totalChildren = allFamilyMembers.filter(m => m.children && m.children.length > 0)
    .reduce((sum, m) => sum + (m.children?.length || 0), 0);

  const handleAddMember = () => {
    setIsAddingMember(true);
    setFormData({ name: '', spouse: '', photo: '', parentId: '' });
  };

  const handleSaveMember = () => {
    alert('Fitur simpan akan tersambung ke database. Data: ' + JSON.stringify(formData));
    setIsAddingMember(false);
    setEditingMember(null);
    setFormData({ name: '', spouse: '', photo: '', parentId: '' });
  };

  const handleEditMember = (memberId: string) => {
    const member = allFamilyMembers.find(m => m.id === memberId);
    if (member) {
      setEditingMember(memberId);
      setFormData({
        name: member.name,
        spouse: member.spouse || '',
        photo: member.photo || '',
        parentId: '',
      });
    }
  };

  const handleDeleteMember = (memberId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus anggota ini?')) {
      alert('Fitur hapus akan tersambung ke database. ID: ' + memberId);
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-80 h-80 bg-secondary-300/20 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-effect border-b relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="outline" size="icon" className="rounded-full">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600 text-sm mt-1">
                  Kelola Anggota Keluarga
                </p>
              </div>
            </div>
            <Button onClick={handleAddMember} variant="gradient" size="lg" className="gap-2">
              <Plus className="w-5 h-5" />
              Tambah Anggota
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <Stats 
          totalMembers={totalMembers}
          totalCouples={totalCouples}
          totalGenerations={totalGenerations}
          totalChildren={totalChildren}
        />

        {/* Form Add/Edit */}
        {(isAddingMember || editingMember) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="glass-effect border-2">
              <CardHeader>
                <CardTitle className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  {editingMember ? 'Edit Anggota' : 'Tambah Anggota Baru'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Pasangan
                    </label>
                    <input
                      type="text"
                      value={formData.spouse}
                      onChange={(e) => setFormData({...formData, spouse: e.target.value})}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                      placeholder="Masukkan nama pasangan (opsional)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Orang Tua
                    </label>
                    <select
                      value={formData.parentId}
                      onChange={(e) => setFormData({...formData, parentId: e.target.value})}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                    >
                      <option value="">Pilih orang tua</option>
                      {allFamilyMembers.map(member => (
                        <option key={member.id} value={member.id}>
                          {member.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      URL Foto
                    </label>
                    <input
                      type="text"
                      value={formData.photo}
                      onChange={(e) => setFormData({...formData, photo: e.target.value})}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                      placeholder="https://example.com/photo.jpg"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <Button onClick={handleSaveMember} className="gap-2">
                    <Save className="w-4 h-4" />
                    Simpan
                  </Button>
                  <Button
                    onClick={() => {
                      setIsAddingMember(false);
                      setEditingMember(null);
                    }}
                    variant="outline"
                  >
                    Batal
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Members List */}
        <Card className="glass-effect border-2">
          <CardHeader>
            <CardTitle className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Daftar Anggota Keluarga
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allFamilyMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="card-gradient border-2 border-white hover:border-primary-300">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-primary-300 to-secondary-300 flex-shrink-0">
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
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900 truncate">
                            {member.name}
                          </h3>
                          {member.spouse && (
                            <p className="text-sm text-gray-600 truncate">
                              ♥ {member.spouse}
                            </p>
                          )}
                          <p className="text-xs text-gray-500 mt-1">
                            Generasi {member.generation + 1}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button
                          onClick={() => handleEditMember(member.id)}
                          variant="outline"
                          size="sm"
                          className="flex-1 gap-2"
                        >
                          <Edit className="w-3 h-3" />
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDeleteMember(member.id)}
                          variant="destructive"
                          size="sm"
                          className="flex-1 gap-2"
                        >
                          <Trash2 className="w-3 h-3" />
                          Hapus
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 glass-effect border-2 border-blue-200 rounded-xl p-6"
        >
          <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
            <UserCircle className="w-5 h-5" />
            Informasi
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Total anggota keluarga: {allFamilyMembers.length} orang</li>
            <li>• Untuk menambah foto, upload gambar ke hosting dan masukkan URL-nya</li>
            <li>• Data akan tersimpan secara otomatis ke database</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
