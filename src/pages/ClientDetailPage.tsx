import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Edit, Trash2, UserPlus, Users, 
  Mail, Phone, MapPin, Calendar, CreditCard,
  Loader2, Plus, Trash
} from 'lucide-react';
import { api } from '../services/api';
import { IClient, IFamilyMember } from '../types/client';
import { Modal } from '../components/Modal';
import { FamilyMemberForm } from '../components/FamilyMemberForm';

export const ClientDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [client, setClient] = useState<IClient | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<IFamilyMember | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      api.getClient(id)
        .then(setClient)
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [id]);

  const handleDeleteClient = async () => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      try {
        await api.deleteClient(id!);
        navigate('/');
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleFamilySubmit = async (data: Partial<IFamilyMember>) => {
    setIsSubmitting(true);
    try {
      let updatedClient;
      if (editingMember) {
        updatedClient = await api.updateFamilyMember(id!, editingMember._id!, data);
      } else {
        updatedClient = await api.addFamilyMember(id!, data);
      }
      setClient(updatedClient);
      setIsModalOpen(false);
      setEditingMember(undefined);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteMember = async (memberId: string) => {
    if (window.confirm('Remove this family member?')) {
      try {
        const updatedClient = await api.deleteFamilyMember(id!, memberId);
        setClient(updatedClient);
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
      </div>
    );
  }

  if (!client) return <div>Client not found</div>;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to List
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/clients/${id}/edit`)}
              className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-4 py-2 rounded-xl font-medium transition-colors"
            >
              <Edit className="w-4 h-4" />
              Edit Client
            </button>
            <button
              onClick={handleDeleteClient}
              className="flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 px-4 py-2 rounded-xl font-medium transition-colors border border-rose-500/20"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-xl"
            >
              <div className="flex items-start gap-6 mb-8">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-emerald-500 font-bold text-3xl">
                  {client.firstName[0]}{client.lastName[0]}
                </div>
                <div>
                  <h1 className="text-4xl font-bold tracking-tight">{client.firstName} {client.lastName}</h1>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 rounded-full text-xs font-mono tracking-wider">
                      SSN: {client.ssn}
                    </span>
                    <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold uppercase tracking-widest">
                      Active Client
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-zinc-300">
                    <div className="p-2 bg-zinc-800 rounded-lg"><Mail className="w-4 h-4 text-zinc-500" /></div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Email Address</p>
                      <p className="font-medium">{client.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-zinc-300">
                    <div className="p-2 bg-zinc-800 rounded-lg"><Phone className="w-4 h-4 text-zinc-500" /></div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Phone Number</p>
                      <p className="font-mono font-medium">{client.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-zinc-300">
                    <div className="p-2 bg-zinc-800 rounded-lg"><Calendar className="w-4 h-4 text-zinc-500" /></div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Date of Birth</p>
                      <p className="font-mono font-medium">{client.dob}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-zinc-300">
                    <div className="p-2 bg-zinc-800 rounded-lg"><MapPin className="w-4 h-4 text-zinc-500" /></div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Address</p>
                      <p className="font-medium">{client.address.street}</p>
                      <p className="text-sm text-zinc-400">{client.address.city}, {client.address.state} {client.address.zip}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-zinc-300">
                    <div className="p-2 bg-zinc-800 rounded-lg"><CreditCard className="w-4 h-4 text-zinc-500" /></div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Driver License</p>
                      <p className="font-medium">{client.driverLicense.number} ({client.driverLicense.state})</p>
                      <p className="text-xs text-zinc-500 mt-1">Exp: {client.driverLicense.expirationDate}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Family Members */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl"
            >
              <div className="p-8 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-emerald-500" />
                  <h2 className="text-2xl font-bold tracking-tight">Family Members</h2>
                </div>
                <button
                  onClick={() => { setEditingMember(undefined); setIsModalOpen(true); }}
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Member
                </button>
              </div>
              <div className="p-6">
                {client.familyMembers.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {client.familyMembers.map((member) => (
                      <div key={member._id} className="group bg-zinc-800/50 border border-zinc-700/50 rounded-2xl p-5 hover:border-emerald-500/30 transition-all">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded-md text-[10px] font-bold uppercase tracking-widest">
                              {member.relationship}
                            </span>
                            <h4 className="text-lg font-bold mt-1">{member.firstName} {member.lastName}</h4>
                          </div>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => { setEditingMember(member); setIsModalOpen(true); }}
                              className="p-2 text-zinc-400 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-all"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteMember(member._id!)}
                              className="p-2 text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                            >
                              <Trash className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-500">DOB</span>
                            <span className="font-mono text-zinc-300">{member.dob}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-500">SSN</span>
                            <span className="font-mono text-zinc-300">{member.ssn}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-zinc-500">
                    <UserPlus className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No family members recorded yet.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Sidebar / Stats */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-xl"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-500" />
                Filings History
              </h3>
              {client.filings.length > 0 ? (
                <div className="space-y-4">
                  {client.filings.map((filing, idx) => (
                    <div key={idx} className="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-lg font-bold">{filing.year}</span>
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded-md text-[10px] font-bold uppercase">
                          {filing.status}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500">Filed: {filing.filedDate}</p>
                      {filing.notes && <p className="text-xs text-zinc-400 mt-2 italic">"{filing.notes}"</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-500 italic">No filing records found.</p>
              )}
            </motion.div>

            <div className="bg-emerald-600 rounded-3xl p-8 text-white shadow-xl shadow-emerald-900/20">
              <h3 className="text-xl font-bold mb-2">Quick Actions</h3>
              <p className="text-emerald-100 text-sm mb-6">Need to generate a report or send a notification?</p>
              <button className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-2xl font-bold transition-colors backdrop-blur-sm border border-white/10">
                Generate Summary
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingMember(undefined); }}
        title={editingMember ? 'Edit Family Member' : 'Add Family Member'}
      >
        <FamilyMemberForm
          initialData={editingMember}
          isSubmitting={isSubmitting}
          onCancel={() => { setIsModalOpen(false); setEditingMember(undefined); }}
          onSubmit={handleFamilySubmit}
        />
      </Modal>
    </div>
  );
};
