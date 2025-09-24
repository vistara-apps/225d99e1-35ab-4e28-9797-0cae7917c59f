'use client';

import { useState } from 'react';
import { ChefHat, Plus, Trash2, Settings, Share } from 'lucide-react';
import { type Sample, type Project } from '../lib/types';
import { SampleCard } from './SampleCard';
import { RoyaltySplitter } from './RoyaltySplitter';

export function RecipePanel() {
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [showRoyaltySplitter, setShowRoyaltySplitter] = useState(false);
  const [recipeSamples, setRecipeSamples] = useState<Sample[]>([]);

  const handleAddSample = (sample: Sample) => {
    if (!recipeSamples.find(s => s.sampleId === sample.sampleId)) {
      setRecipeSamples([...recipeSamples, sample]);
    }
  };

  const handleRemoveSample = (sampleId: string) => {
    setRecipeSamples(recipeSamples.filter(s => s.sampleId !== sampleId));
  };

  const createNewRecipe = () => {
    const newProject: Project = {
      projectId: `project-${Date.now()}`,
      userId: 'current-user',
      title: 'New Recipe',
      description: '',
      createdAt: new Date(),
      samples: []
    };
    setCurrentProject(newProject);
    setRecipeSamples([]);
  };

  return (
    <div className="space-y-4">
      {/* Recipe Header */}
      <div className="glass-effect rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white flex items-center">
            <ChefHat className="w-5 h-5 mr-2" />
            My Recipe
          </h3>
          <button
            onClick={createNewRecipe}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-md transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {currentProject ? (
          <div className="space-y-3">
            <input
              type="text"
              value={currentProject.title}
              onChange={(e) => setCurrentProject({
                ...currentProject,
                title: e.target.value
              })}
              className="input-field w-full"
              placeholder="Recipe name..."
            />
            <textarea
              value={currentProject.description}
              onChange={(e) => setCurrentProject({
                ...currentProject,
                description: e.target.value
              })}
              className="input-field w-full h-20 resize-none"
              placeholder="Describe your remix..."
            />
          </div>
        ) : (
          <div className="text-center py-8">
            <ChefHat className="w-12 h-12 text-white/40 mx-auto mb-3" />
            <p className="text-white/60 mb-4">Start cooking your remix</p>
            <button
              onClick={createNewRecipe}
              className="btn-primary"
            >
              Create New Recipe
            </button>
          </div>
        )}
      </div>

      {/* Ingredients Section */}
      <div className="glass-effect rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-white">Ingredients</h4>
          <span className="text-sm text-white/60">
            {recipeSamples.length} samples
          </span>
        </div>

        {recipeSamples.length > 0 ? (
          <div className="space-y-3">
            {recipeSamples.map((sample) => (
              <div key={sample.sampleId} className="relative group">
                <SampleCard
                  sample={sample}
                  variant="compact"
                  isInRecipe={true}
                />
                <button
                  onClick={() => handleRemoveSample(sample.sampleId)}
                  className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-500 text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Plus className="w-8 h-8 text-white/40" />
            </div>
            <p className="text-white/60 text-sm">
              Add samples from the discovery panel to start building your recipe
            </p>
          </div>
        )}
      </div>

      {/* Collaborators Section */}
      {recipeSamples.length > 0 && (
        <div className="glass-effect rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-white">Collaborators</h4>
            <button
              onClick={() => setShowRoyaltySplitter(!showRoyaltySplitter)}
              className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-md transition-colors duration-200"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">You</span>
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">Producer</p>
                <p className="text-white/60 text-xs">60% split</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3">
              <div className="w-8 h-8 bg-warm-orange rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">RO</span>
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">Rights Owners</p>
                <p className="text-white/60 text-xs">40% split</p>
              </div>
            </div>

            <button className="w-full py-2 px-4 bg-white/20 hover:bg-white/30 text-white rounded-md text-sm transition-colors duration-200 flex items-center justify-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Collaborator</span>
            </button>
          </div>
        </div>
      )}

      {/* Actions */}
      {recipeSamples.length > 0 && (
        <div className="space-y-2">
          <button className="w-full btn-primary flex items-center justify-center space-x-2">
            <Share className="w-4 h-4" />
            <span>Share Recipe</span>
          </button>
          <button className="w-full bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-md transition-colors duration-200">
            Save Draft
          </button>
        </div>
      )}

      {/* Royalty Splitter Modal */}
      {showRoyaltySplitter && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass-effect rounded-lg p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
            <RoyaltySplitter
              variant="advanced"
              onClose={() => setShowRoyaltySplitter(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
