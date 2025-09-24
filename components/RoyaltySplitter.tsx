'use client';

import { useState } from 'react';
import { Plus, Trash2, X, DollarSign, Users } from 'lucide-react';
import { cn } from '../lib/utils';

interface Collaborator {
  id: string;
  name: string;
  walletAddress: string;
  percentage: number;
  role: string;
}

interface RoyaltySplitterProps {
  variant?: 'simple' | 'advanced';
  onClose?: () => void;
  className?: string;
}

export function RoyaltySplitter({ 
  variant = 'simple', 
  onClose,
  className 
}: RoyaltySplitterProps) {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: '1',
      name: 'You (Producer)',
      walletAddress: '0x1234...5678',
      percentage: 60,
      role: 'Producer'
    },
    {
      id: '2',
      name: 'Rights Owners',
      walletAddress: '0xabcd...efgh',
      percentage: 40,
      role: 'Rights Owner'
    }
  ]);

  const [newCollaborator, setNewCollaborator] = useState({
    name: '',
    walletAddress: '',
    percentage: 0,
    role: 'Collaborator'
  });

  const totalPercentage = collaborators.reduce((sum, collab) => sum + collab.percentage, 0);

  const addCollaborator = () => {
    if (newCollaborator.name && newCollaborator.walletAddress && newCollaborator.percentage > 0) {
      const collaborator: Collaborator = {
        id: Date.now().toString(),
        ...newCollaborator
      };
      setCollaborators([...collaborators, collaborator]);
      setNewCollaborator({
        name: '',
        walletAddress: '',
        percentage: 0,
        role: 'Collaborator'
      });
    }
  };

  const removeCollaborator = (id: string) => {
    setCollaborators(collaborators.filter(c => c.id !== id));
  };

  const updateCollaborator = (id: string, field: keyof Collaborator, value: string | number) => {
    setCollaborators(collaborators.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const redistributeEqually = () => {
    const equalPercentage = Math.floor(100 / collaborators.length);
    const remainder = 100 - (equalPercentage * collaborators.length);
    
    setCollaborators(collaborators.map((c, index) => ({
      ...c,
      percentage: equalPercentage + (index === 0 ? remainder : 0)
    })));
  };

  if (variant === 'simple') {
    return (
      <div className={cn('glass-effect rounded-lg p-4', className)}>
        <h4 className="font-medium text-white mb-4 flex items-center">
          <DollarSign className="w-4 h-4 mr-2" />
          Royalty Splits
        </h4>
        
        <div className="space-y-3">
          {collaborators.map((collaborator) => (
            <div key={collaborator.id} className="flex items-center justify-between bg-white/10 rounded-lg p-3">
              <div>
                <p className="text-white text-sm font-medium">{collaborator.name}</p>
                <p className="text-white/60 text-xs">{collaborator.role}</p>
              </div>
              <div className="text-right">
                <p className="text-white font-semibold">{collaborator.percentage}%</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-white/20">
          <div className="flex justify-between items-center">
            <span className="text-white/70">Total:</span>
            <span className={cn(
              'font-semibold',
              totalPercentage === 100 ? 'text-accent' : 'text-red-400'
            )}>
              {totalPercentage}%
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center">
          <Users className="w-5 h-5 mr-2" />
          Royalty Splitter
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Current Collaborators */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-medium text-white">Current Splits</h4>
          <button
            onClick={redistributeEqually}
            className="text-sm text-accent hover:text-accent/80 underline"
          >
            Distribute Equally
          </button>
        </div>

        {collaborators.map((collaborator) => (
          <div key={collaborator.id} className="bg-white/10 rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={collaborator.name}
                  onChange={(e) => updateCollaborator(collaborator.id, 'name', e.target.value)}
                  className="input-field w-full text-sm"
                  placeholder="Collaborator name"
                />
                <input
                  type="text"
                  value={collaborator.walletAddress}
                  onChange={(e) => updateCollaborator(collaborator.id, 'walletAddress', e.target.value)}
                  className="input-field w-full text-sm font-mono"
                  placeholder="Wallet address or ENS"
                />
                <select
                  value={collaborator.role}
                  onChange={(e) => updateCollaborator(collaborator.id, 'role', e.target.value)}
                  className="input-field w-full text-sm"
                >
                  <option value="Producer">Producer</option>
                  <option value="Rights Owner">Rights Owner</option>
                  <option value="Collaborator">Collaborator</option>
                  <option value="Vocalist">Vocalist</option>
                  <option value="Instrumentalist">Instrumentalist</option>
                </select>
              </div>
              
              <div className="ml-4 flex items-center space-x-2">
                <div className="text-right">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={collaborator.percentage}
                    onChange={(e) => updateCollaborator(collaborator.id, 'percentage', parseInt(e.target.value) || 0)}
                    className="input-field w-16 text-sm text-center"
                  />
                  <p className="text-white/60 text-xs mt-1">%</p>
                </div>
                
                {collaborators.length > 1 && (
                  <button
                    onClick={() => removeCollaborator(collaborator.id)}
                    className="text-red-400 hover:text-red-300 transition-colors duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Collaborator */}
      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
        <h5 className="font-medium text-white mb-3">Add Collaborator</h5>
        
        <div className="space-y-3">
          <input
            type="text"
            value={newCollaborator.name}
            onChange={(e) => setNewCollaborator({ ...newCollaborator, name: e.target.value })}
            className="input-field w-full text-sm"
            placeholder="Name or username"
          />
          <input
            type="text"
            value={newCollaborator.walletAddress}
            onChange={(e) => setNewCollaborator({ ...newCollaborator, walletAddress: e.target.value })}
            className="input-field w-full text-sm font-mono"
            placeholder="Wallet address or ENS name"
          />
          <div className="flex space-x-2">
            <select
              value={newCollaborator.role}
              onChange={(e) => setNewCollaborator({ ...newCollaborator, role: e.target.value })}
              className="input-field flex-1 text-sm"
            >
              <option value="Collaborator">Collaborator</option>
              <option value="Producer">Producer</option>
              <option value="Vocalist">Vocalist</option>
              <option value="Instrumentalist">Instrumentalist</option>
            </select>
            <input
              type="number"
              min="0"
              max="100"
              value={newCollaborator.percentage}
              onChange={(e) => setNewCollaborator({ ...newCollaborator, percentage: parseInt(e.target.value) || 0 })}
              className="input-field w-20 text-sm text-center"
              placeholder="%"
            />
          </div>
          
          <button
            onClick={addCollaborator}
            className="w-full bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-md text-sm transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Collaborator</span>
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white/10 rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white font-medium">Total Split:</span>
          <span className={cn(
            'text-lg font-bold',
            totalPercentage === 100 ? 'text-accent' : 'text-red-400'
          )}>
            {totalPercentage}%
          </span>
        </div>
        
        {totalPercentage !== 100 && (
          <p className="text-red-400 text-sm">
            {totalPercentage > 100 
              ? `Over by ${totalPercentage - 100}%` 
              : `Under by ${100 - totalPercentage}%`
            }
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        {onClose && (
          <button
            onClick={onClose}
            className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-md transition-colors duration-200"
          >
            Cancel
          </button>
        )}
        <button
          disabled={totalPercentage !== 100}
          className="flex-1 bg-accent hover:bg-accent/90 disabled:bg-gray-500 disabled:cursor-not-allowed text-white py-2 px-4 rounded-md transition-colors duration-200"
        >
          Save Splits
        </button>
      </div>
    </div>
  );
}
