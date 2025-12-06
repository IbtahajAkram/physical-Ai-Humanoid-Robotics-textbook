import React, { useState } from 'react';
import { Languages, Loader2 } from 'lucide-react';

interface TranslateButtonProps {
  text: string;
  onTranslated?: (translatedText: string) => void;
}

export default function TranslateButton({ text, onTranslated }: TranslateButtonProps) {
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) return;

    setIsTranslating(true);
    try {
      // API call to backend translation endpoint
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text,
          targetLanguage: 'ur', // Urdu
        }),
      });

      const data = await response.json();
      const translation = data.translation;

      setTranslatedText(translation);
      setShowTranslation(true);
      onTranslated?.(translation);
    } catch (error) {
      console.error('Translation error:', error);
      // Fallback to Google Translate API if backend fails
      try {
        const googleTranslateUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ur&dt=t&q=${encodeURIComponent(text)}`;
        const response = await fetch(googleTranslateUrl);
        const data = await response.json();
        const translation = data[0][0][0];

        setTranslatedText(translation);
        setShowTranslation(true);
        onTranslated?.(translation);
      } catch (fallbackError) {
        console.error('Fallback translation failed:', fallbackError);
        alert('Translation failed. Please try again.');
      }
    } finally {
      setIsTranslating(false);
    }
  };

  const toggleTranslation = () => {
    setShowTranslation(!showTranslation);
  };

  return (
    <div className="inline-block">
      <button
        onClick={handleTranslate}
        disabled={isTranslating || !text.trim()}
        className="flex items-center gap-2 px-3 py-1 text-sm bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-md transition-colors"
        title="Translate to Urdu"
      >
        {isTranslating ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Languages className="w-4 h-4" />
        )}
        {isTranslating ? 'Translating...' : 'اردو'}
      </button>

      {translatedText && (
        <div className="mt-2">
          <button
            onClick={toggleTranslation}
            className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
          >
            {showTranslation ? 'Hide Translation' : 'Show Translation'}
          </button>

          {showTranslation && (
            <div className="mt-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
              <p className="text-sm text-green-800 dark:text-green-200 font-medium">
                اردو ترجمہ:
              </p>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1" dir="rtl">
                {translatedText}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
