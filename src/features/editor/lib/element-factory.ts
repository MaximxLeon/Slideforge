import type {
  ImageElement,
  ShapeElement,
  TextElement
} from '../types/editor-element'

const createId = () => crypto.randomUUID()

export function createTextElement(): TextElement {
  return {
    id: createId(),
    type: 'text',
    x: 660,
    y: 440,
    width: 600,
    height: 120,
    rotation: 0,
    opacity: 1,
    locked: false,
    visible: true,

    content: 'Введите текст',
    fontSize: 48,
    fontFamily: 'Arial',
    fontWeight: 600,
    color: '#171717',
    textAlign: 'left'
  }
}

export function createShapeElement(): ShapeElement {
  return {
    id: createId(),
    type: 'shape',
    x: 760,
    y: 390,
    width: 400,
    height: 300,
    rotation: 0,
    opacity: 1,
    locked: false,
    visible: true,

    shape: 'rectangle',
    fill: '#8b5cf6',
    stroke: '#7c3aed',
    strokeWidth: 2
  }
}

export function createImageElement(src: string): ImageElement {
  return {
    id: createId(),
    type: 'image',
    x: 660,
    y: 340,
    width: 600,
    height: 400,
    rotation: 0,
    opacity: 1,
    locked: false,
    visible: true,

    src,
    alt: 'Изображение',
    objectFit: 'cover'
  }
}
