import os
from googletrans import Translator
from typing import Optional

class TranslationService:
    def __init__(self):
        self.translator = Translator()

    async def translate_text(self, text: str, target_language: str = "ur") -> str:
        """Translate text to target language using Google Translate"""
        try:
            # Detect source language
            detection = await self.translator.detect(text)
            source_lang = detection.lang

            # Translate text
            translation = await self.translator.translate(
                text,
                src=source_lang,
                dest=target_language
            )

            return translation.text

        except Exception as e:
            print(f"Translation error: {e}")
            # Fallback: return original text
            return text

# Initialize translation service
translation_service = TranslationService()
