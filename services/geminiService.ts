import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Scene, Language, AdventureSettings } from '../types';
import { GEMINI_TEXT_MODEL, IMAGEN_MODEL } from '../constants';
import { translations } from '../lib/i18n';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        description: {
            type: Type.STRING,
            description: "A vivid, third-person description of the current scene."
        },
        choices: {
            type: Type.ARRAY,
            description: "An array of 3-4 short, action-oriented choices for the player. This should be an empty array if is_game_over is true.",
            items: {
                type: Type.STRING
            }
        },
        image_prompt_en: {
            type: Type.STRING,
            description: "A short, descriptive summary of the scene in English (max 20 words), suitable for an image generation prompt. Example: 'A knight stands before a glowing cave entrance in a dark forest'."
        },
        is_game_over: {
            type: Type.BOOLEAN,
            description: "Set to true if the player's choice leads to death, capture, or a clear failure state."
        }
    },
    required: ['description', 'choices', 'image_prompt_en'],
};

interface StoryContent {
    description: string;
    choices: string[];
    image_prompt_en: string;
    is_game_over?: boolean;
}

const generateStoryContent = async (context: string, storyHistory: string[], language: Language, settings: AdventureSettings): Promise<StoryContent> => {
    const isInitialScene = storyHistory.length === 0;
    const t = translations[language].gemini;
    const endChoiceText = translations[language].endGameChoice;

    const textLengthInstruction = t.textLengthInstructions[settings.textLength];
    const systemInstruction = `${t.systemInstruction} ${textLengthInstruction}`;
    
    const temperatureMap = {
        grounded: 0.7,
        balanced: 0.9,
        imaginative: 1.0,
    };
    const temperature = temperatureMap[settings.creativity];

    const prompt = isInitialScene ?
        t.initialPrompt(context) :
        t.followUpPrompt(storyHistory.join('\n\n'), context, endChoiceText);

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: GEMINI_TEXT_MODEL,
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: responseSchema,
            temperature: temperature
        }
    });

    try {
        const text = response.text.trim();
        // The response text is already a JSON string because of responseMimeType
        return JSON.parse(text);
    } catch (e) {
        console.error("Failed to parse JSON from Gemini:", response.text);
        throw new Error(t.errorParse);
    }
};

const generateSceneImage = async (description: string, imageStyle: AdventureSettings['imageStyle']): Promise<string> => {
    const imageStylePromptMap: Record<AdventureSettings['imageStyle'], string> = {
        digital_painting: "Digital painting, fantasy art, cinematic lighting, epic, detailed.",
        anime: "Anime style, key visual, vibrant colors, detailed background, by a famous anime studio.",
        photorealistic: "Photorealistic, 8k, ultra-detailed, cinematic photography, shot on film with a 50mm lens.",
    };


    const imageStylePrompt = imageStylePromptMap[imageStyle];
    // Image prompt is always in English for better consistency
    const imagePrompt = `${imageStylePrompt} Scene: ${description}`;
    
    const response = await ai.models.generateImages({
        model: IMAGEN_MODEL,
        prompt: imagePrompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '16:9',
        },
    });

    const base64ImageBytes: string | undefined = response.generatedImages?.[0]?.image.imageBytes;

    if (!base64ImageBytes) {
        throw new Error("The magic ink has dried up; could not paint the scene.");
    }

    return `data:image/jpeg;base64,${base64ImageBytes}`;
};

export const generateAdventureScene = async (context: string, storyHistory: string[], language: Language, settings: AdventureSettings): Promise<Scene> => {
    const { description, choices, image_prompt_en, is_game_over } = await generateStoryContent(context, storyHistory, language, settings);
    // Always use the English prompt for image generation
    const imageUrl = await generateSceneImage(image_prompt_en, settings.imageStyle);

    return {
        description,
        choices,
        imageUrl,
        isGameOver: is_game_over ?? false,
    };
};