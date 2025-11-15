'use server';

import { removeBackgroundAndPreview, type RemoveBackgroundInput } from '@/ai/flows/background-removal-preview';

export async function removeBackgroundAction(
  input: RemoveBackgroundInput
): Promise<{ processedPhotoDataUri: string } | { error: string }> {
  try {
    const result = await removeBackgroundAndPreview(input);
    if (result && result.processedPhotoDataUri) {
        return result;
    }
    return { error: 'Failed to process image. The AI model did not return a result.' };
  } catch (e) {
    console.error('Background removal failed:', e);
    if (e instanceof Error) {
        return { error: e.message };
    }
    return { error: 'An unknown error occurred during background removal.' };
  }
}
