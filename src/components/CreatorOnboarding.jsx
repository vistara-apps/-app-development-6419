import React, { useState } from 'react';
import { Upload, Plus, ChevronRight, CheckCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const CreatorOnboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    socialLinks: '',
    tokenName: '',
    tokenSymbol: '',
    tokenSupply: '1000000',
    useExistingToken: false,
    existingTokenAddress: '',
    firstMarketMetric: '',
    firstMarketPrediction: '',
    firstMarketDuration: '24'
  });
  const [isCreating, setIsCreating] = useState(false);
  const { createSession } = usePaymentContext();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    setIsCreating(true);
    try {
      // Simulate token creation and market setup
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newCreator = {
        creatorId: Date.now().toString(),
        name: formData.name,
        bio: formData.bio,
        socialLinks: [formData.socialLinks],
        tokenSymbol: formData.tokenSymbol,
        tokenAddress: `0x${Math.random().toString(16).substr(2, 40)}`,
        tokenPrice: 0.10,
        followers: 0,
        avgViews: 0
      };

      onComplete?.(newCreator);
    } catch (error) {
      console.error('Error creating creator profile:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Creator Profile</h2>
              <p className="text-text-secondary">Tell us about yourself to get started</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-text-primary text-sm font-medium mb-2">Creator Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter your creator name"
                  className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
                />
              </div>
              
              <div>
                <label className="block text-text-primary text-sm font-medium mb-2">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  placeholder="Describe your content and what you create"
                  rows={3}
                  className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
                />
              </div>
              
              <div>
                <label className="block text-text-primary text-sm font-medium mb-2">Social Handle</label>
                <input
                  type="text"
                  value={formData.socialLinks}
                  onChange={(e) => handleInputChange('socialLinks', e.target.value)}
                  placeholder="@yourusername"
                  className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Creator Token</h2>
              <p className="text-text-secondary">Create or connect your creator token</p>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleInputChange('useExistingToken', false)}
                  className={`p-4 rounded-lg border transition-all ${
                    !formData.useExistingToken 
                      ? 'border-primary bg-primary/20' 
                      : 'border-white/10 bg-surface/30'
                  }`}
                >
                  <Plus className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-text-primary font-medium">Create New Token</div>
                  <div className="text-text-secondary text-xs">Mint a new ERC-20 token</div>
                </button>
                
                <button
                  onClick={() => handleInputChange('useExistingToken', true)}
                  className={`p-4 rounded-lg border transition-all ${
                    formData.useExistingToken 
                      ? 'border-primary bg-primary/20' 
                      : 'border-white/10 bg-surface/30'
                  }`}
                >
                  <Upload className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-text-primary font-medium">Use Existing Token</div>
                  <div className="text-text-secondary text-xs">Connect your token</div>
                </button>
              </div>
              
              {!formData.useExistingToken ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-text-primary text-sm font-medium mb-2">Token Name</label>
                      <input
                        type="text"
                        value={formData.tokenName}
                        onChange={(e) => handleInputChange('tokenName', e.target.value)}
                        placeholder="Creator Token"
                        className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label className="block text-text-primary text-sm font-medium mb-2">Symbol</label>
                      <input
                        type="text"
                        value={formData.tokenSymbol}
                        onChange={(e) => handleInputChange('tokenSymbol', e.target.value.toUpperCase())}
                        placeholder="CRT"
                        maxLength={5}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-text-primary text-sm font-medium mb-2">Initial Supply</label>
                    <input
                      type="number"
                      value={formData.tokenSupply}
                      onChange={(e) => handleInputChange('tokenSupply', e.target.value)}
                      placeholder="1000000"
                      className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-text-primary text-sm font-medium mb-2">Token Contract Address</label>
                  <input
                    type="text"
                    value={formData.existingTokenAddress}
                    onChange={(e) => handleInputChange('existingTokenAddress', e.target.value)}
                    placeholder="0x..."
                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
                  />
                </div>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">First Prediction Market</h2>
              <p className="text-text-secondary">Create your first prediction market to engage fans</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-text-primary text-sm font-medium mb-2">Performance Metric</label>
                <select
                  value={formData.firstMarketMetric}
                  onChange={(e) => handleInputChange('firstMarketMetric', e.target.value)}
                  className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-primary/50"
                >
                  <option value="">Select a metric</option>
                  <option value="views">Stream/Video Views</option>
                  <option value="followers">Follower Growth</option>
                  <option value="engagement">Engagement Rate</option>
                  <option value="revenue">Revenue/Sales</option>
                  <option value="custom">Custom Metric</option>
                </select>
              </div>
              
              <div>
                <label className="block text-text-primary text-sm font-medium mb-2">Prediction Question</label>
                <input
                  type="text"
                  value={formData.firstMarketPrediction}
                  onChange={(e) => handleInputChange('firstMarketPrediction', e.target.value)}
                  placeholder="Will I hit 10K views in my next stream?"
                  className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
                />
              </div>
              
              <div>
                <label className="block text-text-primary text-sm font-medium mb-2">Duration (hours)</label>
                <select
                  value={formData.firstMarketDuration}
                  onChange={(e) => handleInputChange('firstMarketDuration', e.target.value)}
                  className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-primary/50"
                >
                  <option value="1">1 hour</option>
                  <option value="6">6 hours</option>
                  <option value="24">24 hours</option>
                  <option value="72">3 days</option>
                  <option value="168">1 week</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Review & Deploy</h2>
              <p className="text-text-secondary">Review your setup before deploying</p>
            </div>
            
            <div className="space-y-4">
              <div className="glass-effect rounded-lg p-4">
                <h3 className="text-text-primary font-semibold mb-3">Creator Profile</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Name:</span>
                    <span className="text-text-primary">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Bio:</span>
                    <span className="text-text-primary">{formData.bio.substring(0, 30)}...</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Handle:</span>
                    <span className="text-text-primary">{formData.socialLinks}</span>
                  </div>
                </div>
              </div>
              
              <div className="glass-effect rounded-lg p-4">
                <h3 className="text-text-primary font-semibold mb-3">Token Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Symbol:</span>
                    <span className="text-text-primary">{formData.tokenSymbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Supply:</span>
                    <span className="text-text-primary">{parseInt(formData.tokenSupply).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="glass-effect rounded-lg p-4">
                <h3 className="text-text-primary font-semibold mb-3">First Market</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Metric:</span>
                    <span className="text-text-primary">{formData.firstMarketMetric}</span>
                  </div>
                  <div className="text-text-primary">{formData.firstMarketPrediction}</div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Duration:</span>
                    <span className="text-text-primary">{formData.firstMarketDuration} hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name && formData.bio && formData.socialLinks;
      case 2:
        return formData.useExistingToken 
          ? formData.existingTokenAddress
          : formData.tokenName && formData.tokenSymbol && formData.tokenSupply;
      case 3:
        return formData.firstMarketMetric && formData.firstMarketPrediction;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass-effect rounded-xl p-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3, 4].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                stepNum <= step 
                  ? 'border-primary bg-primary text-white' 
                  : 'border-white/20 text-text-secondary'
              }`}>
                {stepNum < step ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  stepNum
                )}
              </div>
              {stepNum < 4 && (
                <div className={`w-16 h-0.5 mx-2 ${
                  stepNum < step ? 'bg-primary' : 'bg-white/20'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        {renderStep()}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-6 py-3 text-text-secondary hover:text-text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Back
          </button>
          
          <button
            onClick={handleNext}
            disabled={!canProceed() || isCreating}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isCreating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Creating...</span>
              </>
            ) : (
              <>
                <span>{step === 4 ? 'Deploy' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatorOnboarding;