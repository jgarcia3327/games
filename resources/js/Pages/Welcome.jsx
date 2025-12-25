import React, { useState } from 'react';
import { Settings, RefreshCw, PhilippinePeso } from 'lucide-react';
import { Head } from '@inertiajs/react';

export default function Welcome({ auth, drawOptions }) {
  const [labels, setLabels] = useState(drawOptions);
  const size = drawOptions.length;
  
  const [selectedLabels, setSelectedLabels] = useState([]);
  const [finalSelection, setFinalSelection] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentHighlight, setCurrentHighlight] = useState(null);

  const weightedRandomSelection = () => {
    const totalWeight = labels.reduce((sum, label) => sum + label.weight, 0);
    const selected = [];
    const availableLabels = [...labels];

    for (let i = 0; i < size && availableLabels.length > 0; i++) {
      const currentTotal = availableLabels.reduce((sum, label) => sum + label.weight, 0);
      let random = Math.random() * currentTotal;
      
      for (let j = 0; j < availableLabels.length; j++) {
        random -= availableLabels[j].weight;
        if (random <= 0) {
          selected.push(availableLabels[j]);
          availableLabels.splice(j, 1);
          break;
        }
      }
    }

    setSelectedLabels(selected);
    setFinalSelection(null);
  };

  const selectFinalLabel = () => {
    if (selectedLabels.length > 0 && !isAnimating) {
      setIsAnimating(true);
      setFinalSelection(null);
      
      let count = 0;
      const totalCycles = 20;
      const baseDelay = 200;
      
      const selectWeightedLabel = (labelsArray) => {
        const totalWeight = labelsArray.reduce((sum, label) => sum + label.weight, 0);
        let random = Math.random() * totalWeight;
        
        for (let i = 0; i < labelsArray.length; i++) {
          random -= labelsArray[i].weight;
          if (random <= 0) {
            return labelsArray[i];
          }
        }
        return labelsArray[labelsArray.length - 1];
      };
      
      const animate = () => {
        if (count < totalCycles) {
          const randomIndex = Math.floor(Math.random() * selectedLabels.length);
          setCurrentHighlight(selectedLabels[randomIndex]);
          
          const delay = baseDelay + (count * 15);
          
          count++;
          setTimeout(animate, delay);
        } else {
          const winner = selectWeightedLabel(selectedLabels);
          setCurrentHighlight(winner);
          setFinalSelection(winner);
          setIsAnimating(false);
        }
      };
      
      animate();
    }
  };

  const updateWeight = (id, newWeight) => {
    setLabels(labels.map(label => 
      label.id === id ? { ...label, weight: Math.max(0, newWeight) } : label
    ));
  };

  const updateName = (id, newName) => {
    setLabels(labels.map(label => 
      label.id === id ? { ...label, name: newName } : label
    ));
  };

  const addLabel = () => {
    const newId = Math.max(...labels.map(l => l.id), 0) + 1;
    setLabels([...labels, { id: newId, name: `Option ${String.fromCharCode(64 + newId)}`, weight: 10 }]);
  };

  const removeLabel = (id) => {
    if (labels.length > 1) {
      setLabels(labels.filter(label => label.id !== id));
    }
  };

  const totalWeight = labels.reduce((sum, label) => sum + label.weight, 0);

  return (
    <>
        <Head title="Lotter Draw" />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Lotter draw</h1>
                {auth.user && (
                    <button
                        onClick={() => setShowAdmin(!showAdmin)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                    >
                        <Settings size={20} />
                        {showAdmin ? 'Hide' : 'Show'} Admin
                    </button>
                )}
            </div>

            {/* Selection Area */}
            <div className="mb-8">
                <button
                onClick={weightedRandomSelection}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-lg font-semibold w-full justify-center"
                >
                <RefreshCw size={24} />
                TRY MY LUCK...
                </button>

                {selectedLabels.length > 0 && (
                <div className="mt-6">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">4 Random Labels:</h2>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                    {selectedLabels.map((label, index) => (
                        <div
                        key={`${label.id}-${index}`}
                        className={`p-4 rounded-lg text-center font-semibold text-lg shadow-md transition-all duration-300 ${
                            finalSelection?.id === label.id
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white scale-110 shadow-2xl'
                            : currentHighlight?.id === label.id && isAnimating
                            ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white scale-105 shadow-xl'
                            : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                        }`}
                        >
                        {label.name}
                        </div>
                    ))}
                    </div>

                    <button
                        onClick={selectFinalLabel}
                        disabled={isAnimating || finalSelection}
                        className={`flex items-center gap-2 px-6 py-3 text-white rounded-lg transition text-lg font-semibold w-full justify-center ${
                        isAnimating
                            ? 'bg-gray-400 cursor-not-allowed'
                            : finalSelection? 'bg-green-500 hover:bg-green-300' : 'bg-green-600 hover:bg-green-700'
                        }`}
                    >
                        {finalSelection ? 
                            (<>CONGRATULATIONS! YOU WON.</>) 
                            : 
                            (
                                <>
                                <RefreshCw size={24} className={isAnimating ? 'animate-spin' : ''}/>{isAnimating ? 'Drawing...' : 'DRAW'}
                                </>
                            )
                        }
                    </button>

                    {finalSelection && !isAnimating && (
                    <div className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-500 animate-pulse">
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">🎉 Please claim your price:</h3>
                        <p className="text-6xl text-center font-bold text-green-700"><PhilippinePeso/>{finalSelection.name}</p>
                    </div>
                    )}
                </div>
                )}
            </div>

            {/* Admin Panel */}
            {showAdmin && (
                <div className="border-t pt-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Admin Controls</h2>
                <p className="text-sm text-gray-600 mb-4">
                    Adjust weights to control selection probability. Higher weight = higher chance of selection.
                </p>

                <div className="space-y-4">
                    {labels.map((label) => (
                    <div key={label.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <input
                        type="text"
                        value={label.name}
                        onChange={(e) => updateName(label.id, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <div className="flex items-center gap-2">
                        <input
                            type="number"
                            value={label.weight}
                            onChange={(e) => updateWeight(label.id, parseInt(e.target.value) || 0)}
                            className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            min="0"
                        />
                        <span className="text-sm text-gray-600 w-12">
                            {totalWeight > 0 ? `${((label.weight / totalWeight) * 100).toFixed(1)}%` : '0%'}
                        </span>
                        </div>
                        <button
                        onClick={() => removeLabel(label.id)}
                        disabled={labels.length === 1}
                        className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                        Remove
                        </button>
                    </div>
                    ))}
                </div>

                <button
                    onClick={addLabel}
                    className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                    Add New Label
                </button>

                <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
                    <p className="text-sm text-gray-700">
                    <strong>Total Weight:</strong> {totalWeight}
                    </p>
                </div>
                </div>
            )}
            </div>
        </div>
        </div>
    </>
  );
}