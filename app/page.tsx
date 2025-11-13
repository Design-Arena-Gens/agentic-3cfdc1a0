'use client'

import { useState, useRef, useEffect } from 'react'

const COLOR_PRESETS = [
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Green', value: '#10b981' },
  { name: 'Orange', value: '#f59e0b' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Amber', value: '#f59e0b' },
]

const TEMPLATES = [
  { name: 'Modern', id: 'modern' },
  { name: 'Minimal', id: 'minimal' },
  { name: 'Bold', id: 'bold' },
  { name: 'Gradient', id: 'gradient' },
  { name: 'Elegant', id: 'elegant' },
  { name: 'Vibrant', id: 'vibrant' },
]

export default function Home() {
  const [productName, setProductName] = useState('Your Product')
  const [tagline, setTagline] = useState('Premium Quality')
  const [price, setPrice] = useState('$99')
  const [selectedColor, setSelectedColor] = useState('#8b5cf6')
  const [selectedTemplate, setSelectedTemplate] = useState('modern')
  const [productImage, setProductImage] = useState<string | null>(null)
  const [canvasReady, setCanvasReady] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setProductImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateImage = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 1200
    canvas.height = 1200

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Generate based on template
    switch (selectedTemplate) {
      case 'modern':
        drawModernTemplate(ctx, canvas)
        break
      case 'minimal':
        drawMinimalTemplate(ctx, canvas)
        break
      case 'bold':
        drawBoldTemplate(ctx, canvas)
        break
      case 'gradient':
        drawGradientTemplate(ctx, canvas)
        break
      case 'elegant':
        drawElegantTemplate(ctx, canvas)
        break
      case 'vibrant':
        drawVibrantTemplate(ctx, canvas)
        break
    }

    setCanvasReady(true)
  }

  const drawModernTemplate = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, selectedColor)
    gradient.addColorStop(1, adjustColorBrightness(selectedColor, -30))
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Decorative circles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.beginPath()
    ctx.arc(1000, 200, 300, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(200, 1000, 250, 0, Math.PI * 2)
    ctx.fill()

    // Product image placeholder or actual image
    if (productImage) {
      drawProductImage(ctx, canvas, 0.5)
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
      ctx.fillRect(300, 300, 600, 600)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
      ctx.font = 'bold 48px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Upload Product', 600, 580)
      ctx.fillText('Image', 600, 640)
    }

    // Product name
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 80px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(productName, 600, 1050)

    // Tagline
    ctx.font = '36px Arial'
    ctx.fillText(tagline, 600, 1100)

    // Price badge
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.roundRect(450, 150, 300, 80, 40)
    ctx.fill()
    ctx.fillStyle = selectedColor
    ctx.font = 'bold 48px Arial'
    ctx.fillText(price, 600, 205)
  }

  const drawMinimalTemplate = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // White background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Thin accent line
    ctx.strokeStyle = selectedColor
    ctx.lineWidth = 8
    ctx.beginPath()
    ctx.moveTo(100, 200)
    ctx.lineTo(1100, 200)
    ctx.stroke()

    // Product image
    if (productImage) {
      drawProductImage(ctx, canvas, 0.4)
    } else {
      ctx.strokeStyle = selectedColor
      ctx.lineWidth = 4
      ctx.strokeRect(400, 350, 400, 400)
      ctx.fillStyle = selectedColor
      ctx.font = '32px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Product Image', 600, 550)
    }

    // Product name
    ctx.fillStyle = '#000000'
    ctx.font = 'bold 72px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(productName, 600, 950)

    // Tagline
    ctx.fillStyle = '#666666'
    ctx.font = '32px Arial'
    ctx.fillText(tagline, 600, 1000)

    // Price
    ctx.fillStyle = selectedColor
    ctx.font = 'bold 56px Arial'
    ctx.fillText(price, 600, 1080)
  }

  const drawBoldTemplate = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Split background
    ctx.fillStyle = selectedColor
    ctx.fillRect(0, 0, canvas.width, canvas.height / 2)
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, canvas.height / 2, canvas.width, canvas.height / 2)

    // Large diagonal stripe
    ctx.fillStyle = adjustColorBrightness(selectedColor, 20)
    ctx.beginPath()
    ctx.moveTo(0, 400)
    ctx.lineTo(1200, 200)
    ctx.lineTo(1200, 400)
    ctx.lineTo(0, 600)
    ctx.closePath()
    ctx.fill()

    // Product image
    if (productImage) {
      drawProductImage(ctx, canvas, 0.45)
    } else {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(400, 400, 400, 400)
      ctx.fillStyle = selectedColor
      ctx.font = 'bold 40px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('PRODUCT', 600, 620)
    }

    // Product name with outline
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 8
    ctx.font = 'bold 88px Arial'
    ctx.textAlign = 'center'
    ctx.strokeText(productName.toUpperCase(), 600, 1050)
    ctx.fillStyle = selectedColor
    ctx.fillText(productName.toUpperCase(), 600, 1050)

    // Price tag
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(450, 120, 300, 100)
    ctx.fillStyle = '#000000'
    ctx.font = 'bold 56px Arial'
    ctx.fillText(price, 600, 185)
  }

  const drawGradientTemplate = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Radial gradient background
    const gradient = ctx.createRadialGradient(600, 600, 100, 600, 600, 850)
    gradient.addColorStop(0, '#ffffff')
    gradient.addColorStop(0.5, selectedColor)
    gradient.addColorStop(1, adjustColorBrightness(selectedColor, -40))
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Floating shapes
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'
    ctx.beginPath()
    ctx.arc(150, 150, 100, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(1050, 250, 150, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(1100, 1050, 120, 0, Math.PI * 2)
    ctx.fill()

    // Product image with glow
    if (productImage) {
      ctx.shadowColor = 'rgba(255, 255, 255, 0.5)'
      ctx.shadowBlur = 40
      drawProductImage(ctx, canvas, 0.45)
      ctx.shadowBlur = 0
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
      ctx.beginPath()
      ctx.arc(600, 500, 200, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.font = '36px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Upload Image', 600, 510)
    }

    // Text with shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)'
    ctx.shadowBlur = 20
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 76px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(productName, 600, 1000)
    ctx.font = '40px Arial'
    ctx.fillText(tagline, 600, 1050)
    ctx.font = 'bold 64px Arial'
    ctx.fillText(price, 600, 1120)
    ctx.shadowBlur = 0
  }

  const drawElegantTemplate = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Soft background
    ctx.fillStyle = '#f8f8f8'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Elegant frame
    ctx.strokeStyle = selectedColor
    ctx.lineWidth = 3
    ctx.strokeRect(80, 80, canvas.width - 160, canvas.height - 160)
    ctx.strokeRect(100, 100, canvas.width - 200, canvas.height - 200)

    // Decorative corners
    const cornerSize = 60
    ctx.fillStyle = selectedColor
    // Top left
    ctx.fillRect(80, 80, cornerSize, 3)
    ctx.fillRect(80, 80, 3, cornerSize)
    // Top right
    ctx.fillRect(canvas.width - 80 - cornerSize, 80, cornerSize, 3)
    ctx.fillRect(canvas.width - 83, 80, 3, cornerSize)
    // Bottom left
    ctx.fillRect(80, canvas.height - 83, cornerSize, 3)
    ctx.fillRect(80, canvas.height - 80 - cornerSize, 3, cornerSize)
    // Bottom right
    ctx.fillRect(canvas.width - 80 - cornerSize, canvas.height - 83, cornerSize, 3)
    ctx.fillRect(canvas.width - 83, canvas.height - 80 - cornerSize, 3, cornerSize)

    // Product image
    if (productImage) {
      drawProductImage(ctx, canvas, 0.4)
    } else {
      ctx.strokeStyle = selectedColor
      ctx.lineWidth = 2
      ctx.strokeRect(400, 300, 400, 400)
      ctx.fillStyle = selectedColor
      ctx.font = 'italic 28px serif'
      ctx.textAlign = 'center'
      ctx.fillText('Product Photography', 600, 510)
    }

    // Elegant text
    ctx.fillStyle = '#333333'
    ctx.font = 'italic 64px serif'
    ctx.textAlign = 'center'
    ctx.fillText(productName, 600, 900)

    ctx.font = '32px serif'
    ctx.fillStyle = '#666666'
    ctx.fillText(tagline, 600, 950)

    // Price with decoration
    ctx.strokeStyle = selectedColor
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(400, 1020)
    ctx.lineTo(800, 1020)
    ctx.stroke()

    ctx.fillStyle = selectedColor
    ctx.font = 'bold 52px serif'
    ctx.fillText(price, 600, 1010)
  }

  const drawVibrantTemplate = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Dynamic background
    ctx.fillStyle = adjustColorBrightness(selectedColor, 40)
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Colorful shapes
    const shapes = [
      { x: 200, y: 200, r: 150, color: selectedColor },
      { x: 1000, y: 300, r: 180, color: adjustColorBrightness(selectedColor, -20) },
      { x: 150, y: 950, r: 120, color: adjustColorBrightness(selectedColor, 30) },
      { x: 950, y: 1000, r: 160, color: adjustColorBrightness(selectedColor, -30) },
    ]

    shapes.forEach(shape => {
      ctx.fillStyle = shape.color + '80'
      ctx.beginPath()
      ctx.arc(shape.x, shape.y, shape.r, 0, Math.PI * 2)
      ctx.fill()
    })

    // Product image with border
    if (productImage) {
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 10
      ctx.strokeRect(345, 345, 510, 510)
      drawProductImage(ctx, canvas, 0.42)
    } else {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(350, 350, 500, 500)
      ctx.fillStyle = selectedColor
      ctx.font = 'bold 44px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('UPLOAD', 600, 580)
      ctx.fillText('YOUR IMAGE', 600, 640)
    }

    // Bold text
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 84px Arial'
    ctx.textAlign = 'center'
    ctx.strokeStyle = '#000000'
    ctx.lineWidth = 6
    ctx.strokeText(productName.toUpperCase(), 600, 1000)
    ctx.fillText(productName.toUpperCase(), 600, 1000)

    // Price starburst
    ctx.save()
    ctx.translate(600, 150)
    ctx.fillStyle = '#FFD700'
    ctx.beginPath()
    for (let i = 0; i < 16; i++) {
      const angle = (i * Math.PI) / 8
      const r = i % 2 === 0 ? 80 : 50
      const x = Math.cos(angle) * r
      const y = Math.sin(angle) * r
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.fill()
    ctx.strokeStyle = '#FFA500'
    ctx.lineWidth = 4
    ctx.stroke()
    ctx.fillStyle = '#000000'
    ctx.font = 'bold 40px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(price, 0, 15)
    ctx.restore()
  }

  const drawProductImage = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, scale: number) => {
    if (!productImage) return

    const img = new Image()
    img.src = productImage
    img.onload = () => {
      const imgWidth = canvas.width * scale
      const imgHeight = canvas.height * scale
      const x = (canvas.width - imgWidth) / 2
      const y = (canvas.height - imgHeight) / 2

      ctx.drawImage(img, x, y, imgWidth, imgHeight)
    }
  }

  const adjustColorBrightness = (hex: string, percent: number): string => {
    const num = parseInt(hex.replace('#', ''), 16)
    const r = Math.max(0, Math.min(255, ((num >> 16) & 0xff) + percent))
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + percent))
    const b = Math.max(0, Math.min(255, (num & 0xff) + percent))
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')
  }

  const downloadImage = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${productName.replace(/\s+/g, '-').toLowerCase()}-product-image.png`
      a.click()
      URL.revokeObjectURL(url)
    })
  }

  useEffect(() => {
    generateImage()
  }, [productName, tagline, price, selectedColor, selectedTemplate, productImage])

  return (
    <div className="container">
      <div className="header">
        <h1>Product Image Generator</h1>
        <p>Create stunning product images in seconds</p>
      </div>

      <div className="main-content">
        <div className="control-panel">
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Enter product name"
            />
          </div>

          <div className="form-group">
            <label>Tagline</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Enter tagline"
            />
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="$99.99"
            />
          </div>

          <div className="form-group">
            <label>Product Image (Optional)</label>
            <div className="file-input-wrapper">
              <input
                type="file"
                id="file-input"
                accept="image/*"
                onChange={handleImageUpload}
              />
              <label htmlFor="file-input" className="file-input-label">
                {productImage ? '✓ Image Uploaded' : '📁 Upload Product Image'}
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Template Style</label>
            <div className="template-grid">
              {TEMPLATES.map((template) => (
                <div
                  key={template.id}
                  className={`template-option ${selectedTemplate === template.id ? 'selected' : ''}`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  {template.name}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Color Theme</label>
            <div className="color-grid">
              {COLOR_PRESETS.map((color) => (
                <div
                  key={color.value}
                  className={`color-option ${selectedColor === color.value ? 'selected' : ''}`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => setSelectedColor(color.value)}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          <button className="generate-btn" onClick={generateImage}>
            🎨 Generate Image
          </button>
        </div>

        <div className="preview-panel">
          <div className="canvas-wrapper">
            <canvas ref={canvasRef} />
          </div>
          <button
            className="download-btn"
            onClick={downloadImage}
            disabled={!canvasReady}
          >
            ⬇️ Download Image
          </button>
        </div>
      </div>
    </div>
  )
}
