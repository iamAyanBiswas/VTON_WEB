export interface GeneratedImage {
  id: string;
  url: string;
  personImageUrl: string;
  clothImageUrl: string;
  timestamp: Date;
}

export interface ImageInput {
  isPublicURLAvailable:boolean
  file?: File;
  preview?: string;
  publicURL?:string
}

export interface VTONState {
  personImage: ImageInput;
  clothImage: ImageInput;
  isGenerating: boolean;
  outputImage?: string;
}

