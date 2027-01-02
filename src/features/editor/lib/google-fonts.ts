export interface GoogleFont {
  name: string
  category: 'sans-serif' | 'serif' | 'display' | 'handwriting' | 'monospace'
  weights: number[]
}

export const GOOGLE_FONTS: GoogleFont[] = [
  {
    name: 'Roboto',
    category: 'sans-serif',
    weights: [300, 400, 500, 700, 900]
  },
  {
    name: 'Open Sans',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700, 800]
  },
  {
    name: 'Montserrat',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700, 800, 900]
  },
  {
    name: 'Inter',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700, 800, 900]
  },
  { name: 'Lato', category: 'sans-serif', weights: [300, 400, 700, 900] },
  {
    name: 'Poppins',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700, 800, 900]
  },
  {
    name: 'Nunito',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700, 800, 900]
  },
  {
    name: 'Playfair Display',
    category: 'serif',
    weights: [400, 500, 600, 700, 800, 900]
  },
  { name: 'Merriweather', category: 'serif', weights: [300, 400, 700, 900] },
  { name: 'Lora', category: 'serif', weights: [400, 500, 600, 700] },
  { name: 'Oswald', category: 'display', weights: [300, 400, 500, 600, 700] },
  { name: 'Bebas Neue', category: 'display', weights: [400] },
  { name: 'Pacifico', category: 'handwriting', weights: [400] },
  {
    name: 'Dancing Script',
    category: 'handwriting',
    weights: [400, 500, 600, 700]
  },
  {
    name: 'Fira Code',
    category: 'monospace',
    weights: [300, 400, 500, 600, 700]
  }
]

export const SYSTEM_FONTS = [
  'Arial',
  'Helvetica',
  'Georgia',
  'Times New Roman',
  'Verdana',
  'Courier New'
]
