'use client'

import { useState } from 'react'

const colorMap: Record<string, string> = {
  Black: '#111827',
  White: '#ffffff',
  Blue: '#2563eb',
  Brown: '#7c4a2d',
  Beige: '#d6c2a1',
  Grey: '#6b7280',
}

export default function ColorSelector({
  colors,
}: {
  colors: string[]
}) {
  const [selected, setSelected] = useState(colors[0] || '')

  return (
    <div className="mt-6">
      <p className="mb-3 font-semibold">Color</p>

      <div className="flex items-center gap-3">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => setSelected(color)}
            className={`h-10 w-10 rounded-full border-2 transition ${
              selected === color
                ? 'border-black ring-2 ring-black/10'
                : 'border-zinc-300'
            }`}
            style={{ backgroundColor: colorMap[color] || '#e5e7eb' }}
            aria-label={color}
            title={color}
          />
        ))}
      </div>

      {selected && (
        <p className="mt-3 text-sm text-zinc-600">
          Selected color: <span className="font-medium text-black">{selected}</span>
        </p>
      )}
    </div>
  )
}