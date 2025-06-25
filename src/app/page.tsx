"use client";

import React, { useState, useCallback } from 'react';

import { Button } from '@/components/ui/button';

import { ImageUpload } from '@/components/vton-ui/ImageUpload';
import { OutputDisplay } from '@/components/vton-ui/OutputDisplay';
import { HistoryGallery } from '@/components/vton-ui/xHistoryGallery';
import ClothTypeDropdown from '@/components/vton-ui/clothTypeDropdown'
import { ModeToggle } from '@/components/theme-toggle';
import { VTONState, GeneratedImage } from '@/types/vton';
import { Loader2, Wand2 } from 'lucide-react';

export default function Home() {

  const [clothType, setClothType] = useState('');
  const [state, setState] = useState<VTONState>({
    personImage: {
      isPublicURLAvailable: false,
      file: undefined,
      preview: undefined,
      publicURL: undefined
    },
    clothImage: {
      isPublicURLAvailable: false,
      file: undefined,
      preview: undefined,
      publicURL: undefined
    },
    isGenerating: false
  });


  const handlePersonImageChange = useCallback((image: any) => {
    setState(prev => ({ ...prev, personImage: image }));
  }, []);

  const handleClothImageChange = useCallback((image: any) => {
    setState(prev => ({ ...prev, clothImage: image }));
  }, []);


  const handleGenerate = useCallback(async () => {
    console.log(state.personImage.file)


    if (!state.personImage.file) {
      alert('Please upload a person image');
      return;
    }

    if (!state.clothImage.file) {
      alert('Please upload a garment image');
      return;
    }

    setState(prev => ({ ...prev, isGenerating: true }));

    try {
      const formData = new FormData();


      formData.append('personImage', state.personImage.file);
      formData.append('clothImage', state.clothImage.file);

      // Call the VTON API
      const response = await fetch('/api/vton', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to generate VTON result');
      }

      // Create new result entry
      const newResult: GeneratedImage = {
        id: Date.now().toString(),
        url: result.data.resultImageUrl,
        personImageUrl: result.data.personImageUrl,
        clothImageUrl: result.data.clothImageUrl,
        timestamp: new Date(),
      };

      setState(prev => ({
        ...prev,
        isGenerating: false,
        outputImage: result.data.resultImageUrl,
      }));

      let getHistory = localStorage.getItem('history')
      let historyArray = getHistory ? JSON.parse(getHistory) : []
      historyArray.push(newResult)
      localStorage.setItem('history', JSON.stringify(historyArray))

    } catch (error) {
      console.error('VTON Generation Error:', error);
      alert(`Error generating VTON result: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setState(prev => ({ ...prev, isGenerating: false }));
    }
  }, [state.personImage, state.clothImage]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Virtual Try-On
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Upload your images and see how clothes look on you
              </p>
            </div>
            <ModeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
              <h2 className="text-lg font-semibold text-card-foreground mb-6">Upload Images</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                <ImageUpload
                  label="Person Image"
                  placeholder="Upload person image"
                  value={state.personImage}
                  onChange={handlePersonImageChange}
                />

                <ImageUpload
                  label="Garment Image"
                  placeholder="Upload garment image"
                  value={state.clothImage}
                  onChange={handleClothImageChange}
                />
              </div>

              {/* Generate Button */}
              <div className="mt-8 flex justify-between">
                <ClothTypeDropdown value={clothType} onChange={setClothType} />
                <Button
                  onClick={handleGenerate}
                  disabled={state.isGenerating}
                  className='text-base h-10 rounded-md has-[>svg]:px-4 bg-blue-500 text-blue-50 hover:bg-blue-600'
                >{state.isGenerating ? (
                  <>
                    <span>Generating</span>
                    <Loader2 className="animate-spin !h-6 !w-6" />
                  </>
                ) : (
                  <>
                    <Wand2 className='h-5 w-5' />
                    <span>Generate</span>
                  </>
                )}</Button>

              </div>

              {/* Instructions */}
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h3 className="text-sm font-medium text-foreground mb-2">How to use:</h3>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Upload a clear photo of a person</li>
                  <li>• Upload an image of the garment you want to try on</li>
                  <li>• Click Generate to see the virtual try-on result</li>
                  <li>• View your previous results in the history section below</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="lg:col-span-7">
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50 h-fit">
              <OutputDisplay
                imageUrl={state.outputImage}
                isLoading={state.isGenerating}
              />
            </div>
          </div>
        </div>

        {/* History Section */}
        <div className="mt-12">
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
            <HistoryGallery />
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-muted-foreground">
            Virtual Try-On Web Interface • Developer: Ayan Biswas
          </p>
        </div>
      </footer>
    </div>
  );
}