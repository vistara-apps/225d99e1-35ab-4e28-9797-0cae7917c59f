'use client';

import { useState } from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { type Sample } from '../lib/types';
import { formatPrice, cn } from '../lib/utils';

interface LicenseButtonProps {
  sample: Sample;
  variant?: 'primary' | 'secondary';
  onLicense?: () => void;
  className?: string;
}

export function LicenseButton({
  sample,
  variant = 'primary',
  onLicense,
  className
}: LicenseButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLicensing, setIsLicensing] = useState(false);

  const handleLicenseClick = () => {
    setIsModalOpen(true);
    onLicense?.();
  };

  const handleConfirmLicense = async () => {
    setIsLicensing(true);
    
    // Simulate licensing process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLicensing(false);
    setIsModalOpen(false);
    
    // In a real app, this would trigger a blockchain transaction
    console.log('Licensing sample:', sample.sampleId);
  };

  return (
    <>
      <button
        onClick={handleLicenseClick}
        className={cn(
          'inline-flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200',
          variant === 'primary'
            ? 'bg-accent hover:bg-accent/90 text-white'
            : 'bg-white/20 hover:bg-white/30 text-white',
          className
        )}
      >
        <ShieldCheck className="w-4 h-4" />
        <span>License</span>
      </button>

      {/* License Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass-effect rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-white mb-4">
              License Sample
            </h3>
            
            <div className="space-y-4 mb-6">
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white mb-2">{sample.title}</h4>
                <p className="text-white/70 text-sm mb-3">by {sample.artist}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/70">License Type:</span>
                    <span className="text-white capitalize">{sample.licenseTerms.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Price:</span>
                    <span className="text-white font-semibold">{formatPrice(sample.licenseTerms.price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Royalty:</span>
                    <span className="text-white">{sample.licenseTerms.royaltyPercentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Commercial Use:</span>
                    <span className="text-white">
                      {sample.licenseTerms.commercialUse ? 'Allowed' : 'Not Allowed'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Credit Required:</span>
                    <span className="text-white">
                      {sample.licenseTerms.creditRequired ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-3">
                <p className="text-yellow-200 text-sm">
                  <strong>Important:</strong> This license will be recorded on the Base blockchain. 
                  Make sure you understand the terms before proceeding.
                </p>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setIsModalOpen(false)}
                disabled={isLicensing}
                className="flex-1 py-2 px-4 bg-white/20 hover:bg-white/30 text-white rounded-md transition-colors duration-200 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLicense}
                disabled={isLicensing}
                className="flex-1 py-2 px-4 bg-accent hover:bg-accent/90 text-white rounded-md transition-colors duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {isLicensing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Licensing...</span>
                  </>
                ) : (
                  <>
                    <ExternalLink className="w-4 h-4" />
                    <span>Confirm License</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
