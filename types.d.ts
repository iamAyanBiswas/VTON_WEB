interface GeneratedImage {
  id: string;
  url: string;
  personImageUrl: string;
  garmentImageUrl: string;
  timestamp: Date;
}

interface ImageInput {
  isPublicURLAvailable: boolean
  file?: File;
  preview?: string;
  publicURL?: string
}

interface VTONState {
  personImage: ImageInput;
  garmentImage: ImageInput;
  isGenerating: boolean;
  outputImage?: string;
}

type ImageType = 'file' | 'url'

type ParseImageType = { source: 'file'; file: File } | { source: 'url'; url: string } | undefined;

interface VTONJobData {
  id: string;
  person_image_url: string;
  cloth_image_url: string;
  cloth_type: string;
  num_inference_steps: number;
  guidance_scale: number;
  seed: number;
  show_type: string;
}